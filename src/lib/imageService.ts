// 1. Génère l'URL de l'image de fond IA brute via Pollinations (Modèle FLUX)
export function getAiBackgroundImageUrl(promptEn: string): string {
  const enhancedPrompt = `${promptEn}, high quality tech aesthetic, deep navy blue and cyan lighting, minimalist, sleek, 8k resolution, photorealistic`;
  const encodedPrompt = encodeURIComponent(enhancedPrompt);
  
  // Service public gratuit de Pollinations.ai
  return `https://gen.pollinations.ai/image/${encodedPrompt}?width=1080&height=1080&model=flux&nologo=true`;
}

// 2. Construit l'URL finale de notre visuel composite avec la marque
export function buildCompositeImageUrl(params: {
  title: string;
  subtitle: string;
  bgUrl: string;
}): string {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  const query = new URLSearchParams({
    title: params.title,
    subtitle: params.subtitle,
    bgUrl: params.bgUrl,
  });

  return `${baseUrl}/api/og?${query.toString()}`;
}