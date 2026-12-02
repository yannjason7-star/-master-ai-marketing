import { ImageResponse } from 'next/og';
import { NextRequest } from 'next/server';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const title = searchParams.get('title') || 'Ingénierie Web & Digitale';
  const subtitle =
    searchParams.get('subtitle') || 'Architecture logicielle & Cloud sur mesure';
  
  // Si aucune image n'est fournie, on utilise cette image tech 3D sombre par défaut
  const bgUrl =
    searchParams.get('bgUrl') ||
    'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1080&q=80';

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#050B14',
          padding: '70px',
          position: 'relative',
        }}
      >
        {/* 1. Image de fond technologique */}
        <img
          src={bgUrl}
          alt="AI Background"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />

        {/* 2. Filtre dégradé sombre pour un contraste parfait */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundImage:
              'linear-gradient(to top, #050B14 0%, rgba(5, 11, 20, 0.82) 50%, rgba(5, 11, 20, 0.5) 100%)',
          }}
        />

        {/* 3. Lueur ambiante néon cyan en haut à droite */}
        <div
          style={{
            position: 'absolute',
            top: '-100px',
            right: '-100px',
            width: '450px',
            height: '450px',
            borderRadius: '9999px',
            backgroundImage:
              'radial-gradient(circle, rgba(0, 240, 255, 0.3) 0%, transparent 70%)',
          }}
        />

        {/* 4. En-tête : Badge MASTER DIGITAL STUDIO */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: 'rgba(0, 240, 255, 0.15)',
              border: '2px solid #00F0FF',
              borderRadius: '9999px',
              padding: '12px 30px',
            }}
          >
            <span
              style={{
                color: '#00F0FF',
                fontSize: 24,
                fontWeight: 800,
                letterSpacing: '2px',
              }}
            >
              MASTER DIGITAL STUDIO
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              borderRadius: '9999px',
              padding: '10px 24px',
            }}
          >
            <span
              style={{
                color: '#CCD6F6',
                fontSize: 18,
                fontWeight: 600,
                letterSpacing: '1px',
              }}
            >
              PREMIUM TECH
            </span>
          </div>
        </div>

        {/* 5. Corps : Badges de garanties avec pastilles lumineuses en pur CSS */}
        <div
          style={{
            display: 'flex',
            gap: '20px',
            marginTop: 'auto',
            marginBottom: '36px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: 'rgba(10, 25, 47, 0.9)',
              border: '1px solid rgba(0, 240, 255, 0.4)',
              borderRadius: '16px',
              padding: '14px 22px',
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: '9999px',
                backgroundColor: '#00F0FF',
                marginRight: 12,
              }}
            />
            <span style={{ color: '#E2E8F0', fontSize: 20, fontWeight: 700 }}>
              Architecture Robuste
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: 'rgba(10, 25, 47, 0.9)',
              border: '1px solid rgba(0, 240, 255, 0.4)',
              borderRadius: '16px',
              padding: '14px 22px',
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: '9999px',
                backgroundColor: '#00F0FF',
                marginRight: 12,
              }}
            />
            <span style={{ color: '#E2E8F0', fontSize: 20, fontWeight: 700 }}>
              Sécurité & RGPD
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: 'rgba(10, 25, 47, 0.9)',
              border: '1px solid rgba(0, 240, 255, 0.4)',
              borderRadius: '16px',
              padding: '14px 22px',
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: '9999px',
                backgroundColor: '#00F0FF',
                marginRight: 12,
              }}
            />
            <span style={{ color: '#E2E8F0', fontSize: 20, fontWeight: 700 }}>
              Sur Devis Personnalisé
            </span>
          </div>
        </div>

        {/* 6. Bas : Titre principal imposant et Sous-titre */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            maxWidth: '960px',
          }}
        >
          <h1
            style={{
              color: '#FFFFFF',
              fontSize: 64,
              fontWeight: 900,
              lineHeight: 1.15,
              margin: '0 0 16px 0',
            }}
          >
            {title}
          </h1>

          <p
            style={{
              color: '#94A3B8',
              fontSize: 28,
              lineHeight: 1.35,
              margin: 0,
              fontWeight: 500,
            }}
          >
            {subtitle}
          </p>
        </div>
      </div>
    ),
    {
      width: 1080,
      height: 1080,
    }
  );
}