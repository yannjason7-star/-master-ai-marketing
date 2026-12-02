import { NextRequest, NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabaseServer';
import { publishPhotoToFacebook } from '@/lib/metaPublisher';

export const maxDuration = 30;

export async function GET(req: NextRequest) {
  // 1. CONTRÔLE DE SÉCURITÉ : Vérification du Bearer Token secret
  const authHeader = req.headers.get('authorization');
  const expectedSecret = `Bearer ${process.env.CRON_SECRET}`;

  if (!process.env.CRON_SECRET || authHeader !== expectedSecret) {
    return NextResponse.json(
      { success: false, error: "Accès refusé : Jeton CRON_SECRET manquant ou invalide" },
      { status: 401 }
    );
  }

  try {
    // 2. VÉRIFICATION DU KILL SWITCH ET DU NIVEAU D'AUTONOMIE
    const { data: settings, error: setErr } = await supabaseServer
      .from('app_settings')
      .select('*')
      .single();

    if (setErr || !settings) {
      throw new Error("Configuration app_settings introuvable");
    }

    if (settings.is_kill_switch_active) {
      return NextResponse.json({
        success: true,
        message: "Arrêt d'urgence actif (Kill Switch activé). Aucune tâche exécutée.",
      });
    }

    const autonomyLevel = settings.autonomy_level;
    const now = new Date().toISOString();

    // 3. LOGIQUE D'AUTONOMIE AVANCÉE (Niveaux 2 & 3)
    if (autonomyLevel >= 2) {
      // Auto-promotion des posts de haute qualité (>= 8.5/10)
      const { data: highQualityDrafts } = await supabaseServer
        .from('content_items')
        .select('id, quality_score')
        .eq('status', 'PENDING_APPROVAL')
        .gte('quality_score', 8.5)
        .limit(3);

      if (highQualityDrafts && highQualityDrafts.length > 0) {
        for (const draft of highQualityDrafts) {
          await supabaseServer
            .from('content_items')
            .update({
              status: 'APPROVED',
              scheduled_for: now, // Prêt pour diffusion immédiate
            })
            .eq('id', draft.id);

          await supabaseServer.from('execution_logs').insert({
            action: 'AUTO_APPROVE_POST',
            agent_id: 'PUBLISHER',
            status: 'SUCCESS',
            message: `Post ${draft.id} auto-approuvé au Niveau ${autonomyLevel} (Score: ${draft.quality_score}/10)`,
          });
        }
      }
    }

    // 4. RÉCUPÉRATION DU PROCHAIN POST À PUBLIER (Lot de 1 pour garantir 0 timeout)
    const { data: readyPosts, error: postErr } = await supabaseServer
      .from('content_items')
      .select('*')
      .eq('status', 'APPROVED')
      .lte('scheduled_for', now)
      .order('scheduled_for', { ascending: true })
      .limit(1);

    if (postErr) {
      throw new Error(`Erreur lecture content_items : ${postErr.message}`);
    }

    if (!readyPosts || readyPosts.length === 0) {
      return NextResponse.json({
        success: true,
        message: "Worker exécuté avec succès. Aucune publication en attente pour le moment.",
        autonomy_level: autonomyLevel,
        horodatage: now,
      });
    }

    const postToPublish = readyPosts[0];

    // 5. ASSEMBLAGE ET PUBLICATION FACEBOOK
    const messageFacebook = `${postToPublish.post_hook}

${postToPublish.post_body}

👉 ${postToPublish.call_to_action}

—
MASTER DIGITAL STUDIO
« Donnons vie à vos projets digitaux. »

${(postToPublish.hashtags || []).join(' ')}`;

    // Image publique de secours si image_url locale
    const finalImage =
      postToPublish.image_url && postToPublish.image_url.startsWith('http') && !postToPublish.image_url.includes('localhost')
        ? postToPublish.image_url
        : 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1080&q=80';

    const publishResult = await publishPhotoToFacebook({
      caption: messageFacebook,
      imageUrl: finalImage,
    });

    if (!publishResult.success) {
      // Enregistrement de l'échec pour audit
      await supabaseServer
        .from('content_items')
        .update({ status: 'FAILED' })
        .eq('id', postToPublish.id);

      await supabaseServer.from('execution_logs').insert({
        action: 'CRON_PUBLISH_POST',
        agent_id: 'PUBLISHER',
        status: 'ERROR',
        message: `Échec publication post ${postToPublish.id} : ${publishResult.error}`,
      });

      return NextResponse.json(
        { success: false, error: publishResult.error },
        { status: 500 }
      );
    }

    // 6. SUCCÈS : Mise à jour du statut en 'PUBLISHED'
    await supabaseServer
      .from('content_items')
      .update({
        status: 'PUBLISHED',
        published_at: now,
        meta_post_id: publishResult.postId,
      })
      .eq('id', postToPublish.id);

    await supabaseServer.from('execution_logs').insert({
      action: 'CRON_PUBLISH_POST',
      agent_id: 'PUBLISHER',
      status: 'SUCCESS',
      message: `Post ${postToPublish.id} publié avec succès sur Facebook (Meta ID: ${publishResult.postId})`,
    });

    return NextResponse.json({
      success: true,
      message: "Publication diffusée avec succès via le Worker automatique !",
      post_id: postToPublish.id,
      meta_post_id: publishResult.postId,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}