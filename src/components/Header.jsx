export default function Header() {
  return (
    <>
      {/* Anuncio de descuento */}
      <div style={{
        backgroundColor: "rgba(255, 105, 180, 0.8)", // Rosa medio transparente
        color: "white",
        textAlign: "center",
        padding: "10px",
        position: "relative",
        zIndex: 1000,
        fontSize: "1rem",
        borderRadius: "5px",
        margin: "0", // Eliminar márgenes
      }}>
        ¡10% de descuento pagando en efectivo! Aprovecha la promo y no te quede sin!.
      </div> 

      <header className="header bg-light" style={{ padding: '1rem 0', width: '100%', overflow: 'hidden' }}>
        <div
          className="container-xl"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            padding: '0 1rem', // Añadir padding en lugar de margen
            width: '100%', // Asegurarse de que el contenedor ocupe el 100%
          }}
        >
          <a href="index.html" style={{ flexShrink: 0 }}>
            <img
              src="/img/casita.png"
              alt="imagen logo"
              style={{
                maxHeight: '30px', // Misma altura que los íconos
                width: 'auto',
                display: 'block',
                margin: '0 auto', // Centrar la imagen
              }}
            />
          </a>

          <div className="social-icons" style={{ display: 'flex', gap: '0.75rem' }}>
            <a href="https://www.instagram.com/gossip.cake_/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <img
                src="/img/ig.png"
                alt="Instagram"
                style={{
                  maxHeight: '30px',
                  width: 'auto',
                  display: 'block',
                }}
              />
            </a>
            <a href="https://www.tiktok.com/@gossip.cake_?lang=es" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
              <img
                src="/img/tiktok.png"
                alt="TikTok"
                style={{
                  maxHeight: '30px',
                  width: 'auto',
                  display: 'block',
                }}
              />
            </a>
          </div>

          {/* Espacio flexible para empujar nav a la derecha */}
          <div style={{ flexGrow: 1 }}></div>

          <nav>
            <ul
              style={{
                listStyle: 'none',
                display: 'flex',
                gap: '1rem',
                margin: 0,
                padding: 0,
              }}
            >
              {/* Navegación vacía */}
            </ul>
          </nav>
        </div>

        <style>{`
          @media (max-width: 900px) {
            .container{
              padding: 0 1rem;
            }
            .social-icons img {
              max-height: 28px !important;
            }
            a[aria-label="Instagram"],
            a[aria-label="TikTok"] {
              padding: 0.25rem;
            }
          }

          @media (max-width: 480px) {
            .social-icons img {
              max-height: 24px !important;
            }
          }
        `}</style>
      </header>
    </>
  );
}
