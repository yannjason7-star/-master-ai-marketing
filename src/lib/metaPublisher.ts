export interface PublishResult {
  success: boolean;
  postId?: string;
  photoId?: string;
  error?: string;
}

export async function publishPhotoToFacebook(params: {
  caption: string;
  imageUrl: string;
}): Promise<PublishResult> {
  const pageId = process.env.META_PAGE_ID;
  const pageToken = process.env.META_PAGE_ACCESS_TOKEN;

  if (!pageId || !pageToken) {
    throw new Error("Erreur de configuration : META_PAGE_ID ou META_PAGE_ACCESS_TOKEN est manquant dans .env.local");
  }

  // URL officielle de l'API Graph Meta pour publier une photo avec texte
  const graphUrl = `https://graph.facebook.com/v21.0/${pageId}/photos`;

  try {
    const response = await fetch(graphUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        url: params.imageUrl,
        caption: params.caption,
        access_token: pageToken,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Erreur renvoyée par Meta :", data);
      return {
        success: false,
        error: data.error?.message || "Échec de publication sur Meta",
      };
    }

    return {
      success: true,
      postId: data.post_id || data.id,
      photoId: data.id,
    };
  } catch (err: any) {
    return {
      success: false,
      error: err.message || "Erreur de connexion avec les serveurs de Meta",
    };
  }
}