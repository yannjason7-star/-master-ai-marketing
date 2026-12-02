import { NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabaseServer';
import { publishPhotoToFacebook } from '@/lib/metaPublisher';

export const maxDuration = 30;

export async function GET() {
  try {
    // 1. On cherche la publication approuvée en Phase 5
    const { data: post, error: dbError } = await supabaseServer
      .from('content_items')
      .select('*')
      .eq('status', 'APPROVED')
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    if (dbError || !post) {
      return NextResponse.json(
        {
          success: false,
          error: "Aucune publication en statut 'APPROVED' trouvée dans Supabase. Va sur le dashboard et clique sur 'Approuver' d'abord !",
        },
        { status: 400 }
      );
    }

    // 2. Assemblage du texte de publication de marque
    const messageFacebook = `${post.post_hook}

${post.post_body}

👉 ${post.call_to_action}

—
MASTER DIGITAL STUDIO
« Donnons vie à vos projets digitaux. »

${(post.hashtags || []).join(' ')}`;

    // Image publique haute définition pour le test (architecture logicielle & tech)
    const publicTestImage = "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1080&q=80";

    // 3. Appel de l'API Facebook officielle
    const result = await publishPhotoToFacebook({
      caption: messageFacebook,
      imageUrl: publicTestImage,
    });

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          error: result.error,
          conseil: "Vérifie les permissions de ton jeton dans Graph API Explorer.",
        },
        { status: 500 }
      );
    }

    // 4. Succès : On met à jour Supabase avec l'identifiant Facebook officiel !
    await supabaseServer
      .from('content_items')
      .update({
        status: 'PUBLISHED',
        published_at: new Date().toISOString(),
        meta_post_id: result.postId,
      })
      .eq('id', post.id);

    return NextResponse.json({
      success: true,
      message: "Publication envoyée sur la Page Facebook avec SUCCÈS !",
      facebook_post_id: result.postId,
      statut_supabase: "PUBLISHED",
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}