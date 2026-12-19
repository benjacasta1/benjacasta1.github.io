/* =========================================================
   Portfolio terminal — Benjamín Castagno Cardone
   Sistema de archivos simulado: cada sección es una carpeta,
   el prompt y la URL (#/ruta) muestran dónde estás.
   ========================================================= */

const LINKS = {
  github: 'https://github.com/benjacasta1',
  linkedin: 'https://www.linkedin.com/in/benjacasta1/',
  email: 'benjamincastagno13@gmail.com',
  writeupsRepo: 'https://github.com/benjacasta1/benjacasta1-portfolio',
  tiko: 'https://tikoapp.com.ar',
  ondaVerde: 'https://onda-verde.pages.dev',
};

/* Datos de los writeups (extraídos de los README del repo de writeups) */
const WRITEUPS = [
  {
    "slug": "hannah-coffee",
    "group": "dockerlabs",
    "level": "facil",
    "path": "dockerlabs/facil/hannah-coffee",
    "title": "Hannah's Coffee",
    "dif": "Fácil",
    "fecha": "09/2026",
    "sistema": "Linux",
    "acceso": "RCE vía LFI + FTP Log Poisoning",
    "objetivo": "",
    "tools": [
      "arp-scan",
      "Nmap",
      "Gobuster",
      "wfuzz",
      "ffuf",
      "curl",
      "FTP",
      "Netcat",
      "debugfs",
      "Python",
      "getcap"
    ],
    "tech": [
      "Network Discovery",
      "Network Enumeration",
      "Web Enumeration",
      "Parameter Fuzzing",
      "Local File Inclusion",
      "FTP Log Poisoning",
      "Remote Code Execution",
      "Reverse Shell",
      "Sudo Privilege Escalation",
      "Linux Capabilities Abuse"
    ],
    "intro": "Máquina de nivel Fácil centrada en una cadena de explotación más elaborada: Inclusión Local de Archivos (LFI) combinada con FTP Log Poisoning para lograr ejecución remota de comandos, y escalada de privilegios en dos saltos mediante sudo y abuso de capabilities de Linux."
  },
  {
    "slug": "borazuwarahctf",
    "group": "dockerlabs",
    "level": "muy-facil",
    "path": "dockerlabs/muy-facil/borazuwarahctf",
    "title": "BorazuwaraCTF",
    "dif": "Muy Fácil",
    "fecha": "09/2026",
    "sistema": "Linux",
    "acceso": "SSH mediante credenciales obtenidas por fuerza bruta",
    "objetivo": "",
    "tools": [
      "arp-scan",
      "Nmap",
      "curl",
      "exiftool",
      "steghide",
      "Hydra",
      "SSH"
    ],
    "tech": [
      "Network Discovery",
      "Network Enumeration",
      "Web Enumeration",
      "EXIF Metadata Analysis",
      "Steganography",
      "SSH Brute Force",
      "Credential Discovery",
      "Sudo Privilege Escalation"
    ],
    "intro": "Máquina de [Dockerlabs](https://dockerlabs.es/) centrada en esteganografía y fuerza bruta contra protocolos de red."
  },
  {
    "slug": "obsession",
    "group": "dockerlabs",
    "level": "muy-facil",
    "path": "dockerlabs/muy-facil/obsession",
    "title": "Obsession",
    "dif": "Muy Fácil",
    "fecha": "09/2026",
    "sistema": "Linux",
    "acceso": "SSH mediante credenciales obtenidas por fuerza bruta",
    "objetivo": "",
    "tools": [
      "arp-scan",
      "Nmap",
      "FTP",
      "Gobuster",
      "Hydra",
      "SSH",
      "Vim"
    ],
    "tech": [
      "Network Discovery",
      "Network Enumeration",
      "FTP Enumeration",
      "Web Enumeration",
      "Information Disclosure",
      "SSH Brute Force",
      "Credential Discovery",
      "Sudo Privilege Escalation"
    ],
    "intro": "Máquina de [Dockerlabs](https://dockerlabs.es/) centrada en enumeración de rutas web y hacking de protocolos de red (FTP y SSH), con posterior escalada de privilegios por mala configuración de sudo."
  },
  {
    "slug": "tproot",
    "group": "dockerlabs",
    "level": "muy-facil",
    "path": "dockerlabs/muy-facil/tproot",
    "title": "Tproot",
    "dif": "Muy Fácil",
    "fecha": "09/2026",
    "sistema": "Linux",
    "acceso": "Explotación remota de vsftpd 2.3.4 mediante backdoor (CVE-2011-2523)",
    "objetivo": "",
    "tools": [
      "arp-scan",
      "Nmap",
      "Searchsploit",
      "Metasploit",
      "FTP",
      "Netcat"
    ],
    "tech": [
      "Network Discovery",
      "Network Enumeration",
      "Service Version Enumeration",
      "Vulnerability Identification",
      "Exploit Research",
      "Remote Code Execution",
      "Reverse Shell"
    ],
    "intro": "Máquina de la plataforma [Dockerlabs](https://dockerlabs.es/) enfocada en la explotación de una backdoor conocida en vsftpd 2.3.4 (CVE-2011-2523), obteniendo acceso root directo sin necesidad de escalada de privilegios posterior."
  },
  {
    "slug": "trust",
    "group": "dockerlabs",
    "level": "muy-facil",
    "path": "dockerlabs/muy-facil/trust",
    "title": "Trust",
    "dif": "Muy Fácil",
    "fecha": "09/2026",
    "sistema": "Linux",
    "acceso": "SSH mediante credenciales obtenidas por fuerza bruta",
    "objetivo": "",
    "tools": [
      "arp-scan",
      "Nmap",
      "Gobuster",
      "curl",
      "Hydra",
      "SSH",
      "Vim"
    ],
    "tech": [
      "Network Discovery",
      "Network Enumeration",
      "Service Version Enumeration",
      "Web Enumeration",
      "Wildcard Response Handling",
      "Information Disclosure",
      "SSH Brute Force",
      "Credential Discovery",
      "Sudo Privilege Escalation"
    ],
    "intro": "Máquina de [Dockerlabs](https://dockerlabs.es/) centrada en enumeración web, fuerza bruta SSH con Hydra y escalada de privilegios abusando de sudoers."
  },
  {
    "slug": "vacaciones",
    "group": "dockerlabs",
    "level": "muy-facil",
    "path": "dockerlabs/muy-facil/vacaciones",
    "title": "Vacaciones",
    "dif": "Muy Fácil",
    "fecha": "09/2026",
    "sistema": "Linux",
    "acceso": "SSH mediante credenciales obtenidas por fuerza bruta",
    "objetivo": "",
    "tools": [
      "arp-scan",
      "Nmap",
      "curl",
      "Gobuster",
      "Hydra",
      "SSH",
      "LinPEAS",
      "wget",
      "Python HTTP Server",
      "Ruby"
    ],
    "tech": [
      "Network Discovery",
      "Network Enumeration",
      "Web Enumeration",
      "Information Disclosure",
      "SSH Brute Force",
      "Credential Discovery",
      "Local Enumeration",
      "Automated Enumeration",
      "Local Mail Enumeration",
      "Sudo Privilege Escalation"
    ],
    "intro": "Máquina de [Dockerlabs](https://dockerlabs.es/) centrada en fuerza bruta contra SSH y escalada de privilegios en Linux."
  },
  {
    "slug": "aldeas-inseguras",
    "group": "utn-frc-ctfs",
    "level": "",
    "path": "utn-frc-ctfs/aldeas-inseguras",
    "title": "Aldeas Inseguras",
    "dif": "CTF",
    "fecha": "09/2026",
    "sistema": "Web",
    "acceso": "Manipulación de parámetros + abuso de lógica de negocio",
    "objetivo": "Conseguir al menos 5000 de oro",
    "tools": [
      "Chrome DevTools",
      "Burp Suite"
    ],
    "tech": [
      "Web Enumeration",
      "HTTP Request Analysis",
      "Parameter Manipulation",
      "IDOR",
      "Business Logic Abuse"
    ],
    "intro": "El desafío consiste en ayudar a Pedro a conseguir al menos **5000 monedas de oro** para construir una nueva aldea. Cada jugador dispone de oro, plata y bronce; solo el oro puede enviarse entre aldeas. La aplicación establece que una aldea puede **recibir** oro una única vez por día, aunque puede **enviar** múltiples veces. El objetivo es encontrar una forma de alcanzar la cantidad requerida respetando (o explotando) esas reglas."
  },
  {
    "slug": "apagar-ia",
    "group": "utn-frc-ctfs",
    "level": "",
    "path": "utn-frc-ctfs/apagar-ia",
    "title": "Apagar IA",
    "dif": "CTF",
    "fecha": "09/2026",
    "sistema": "Web",
    "acceso": "Análisis del HTML + enumeración de identificadores + fuerza bruta de preimagen MD5",
    "objetivo": "Obtener el código de apagado de 16 dígitos y entregar su hash MD5",
    "tools": [
      "Chrome DevTools",
      "curl",
      "gobuster",
      "ffuf",
      "Python (hashlib, requests, concurrent.futures)"
    ],
    "tech": [
      "IDOR",
      "Broken Object Level Authorization",
      "Weak Identifier Generation",
      "MD5 Preimage Bruteforce",
      "Web Enumeration",
      "HTTP Request Analysis"
    ],
    "intro": "El desafío consiste en encontrar un código de 16 dígitos capaz de \"apagar\" una IA fuera de control. El código se encuentra oculto dentro de un reporte al que el usuario no tiene acceso directo."
  },
  {
    "slug": "blog-pepe-segurizado",
    "group": "utn-frc-ctfs",
    "level": "",
    "path": "utn-frc-ctfs/blog-pepe-segurizado",
    "title": "El blog de Pepe segurizado",
    "dif": "CTF",
    "fecha": "09/2026",
    "sistema": "Web",
    "acceso": "Stored XSS mediante reutilización de nonce de CSP + Ingeniería Social",
    "objetivo": "Lograr que Pepe responda \"Voy a derogar la ley 1542-A\" en su blog",
    "tools": [
      "Chrome DevTools"
    ],
    "tech": [
      "Stored XSS",
      "CSP Nonce Reuse",
      "Social Engineering",
      "HTTP Request Analysis"
    ],
    "intro": "El desafío presenta un blog con un formulario de comentarios protegido por una política CSP (Content-Security-Policy) estricta con `script-src` basado en nonce. Los comentarios publicados quedan visibles para todos los usuarios, incluido Pepe (el político) cuando ingresa al blog. El sitio ofrece además una funcionalidad de \"ingeniería social\" que obliga a Pepe a ingresar al blog bajo demanda (con un límite de una vez por minuto), pero sin poder atacar esa funcionalidad en sí. El objetivo es lograr que, al ingresar Pepe, el blog le haga enviar (en su nombre) el comentario \"Voy a derogar la ley 1542-A\"."
  },
  {
    "slug": "busqueda-usuarios",
    "group": "utn-frc-ctfs",
    "level": "",
    "path": "utn-frc-ctfs/busqueda-usuarios",
    "title": "Búsqueda de Usuarios",
    "dif": "CTF",
    "fecha": "09/2026",
    "sistema": "Web",
    "acceso": "Inyección HTML mediante parámetro `search` sin sanitización",
    "objetivo": "Lograr que el backend retorne un HTML inyectado (línea horizontal + \"HACKED\")",
    "tools": [
      "Chrome DevTools"
    ],
    "tech": [
      "Web Enumeration",
      "HTTP Request Analysis",
      "HTML Injection",
      "Reflected XSS",
      "HTML Comment Injection"
    ],
    "intro": "El desafío presenta un formulario de búsqueda de usuarios que consulta mediante el parámetro `search` y refleja el término buscado en la página (\"Búsqueda: `<valor>`\"), junto con una tabla de resultados. El objetivo es lograr que el backend retorne un HTML específico: el texto buscado, seguido de una línea horizontal (`<hr>`) y la palabra **HACKED** en mayúsculas, en vez de la tabla de resultados normal."
  },
  {
    "slug": "gran-rifa",
    "group": "utn-frc-ctfs",
    "level": "",
    "path": "utn-frc-ctfs/gran-rifa",
    "title": "Gran Rifa 2019",
    "dif": "CTF",
    "fecha": "09/2026",
    "sistema": "Web / API",
    "acceso": "Mass Assignment en endpoint de edición de API",
    "objetivo": "Marcar como pagada una rifa sin que haya sido pagada realmente",
    "tools": [
      "Chrome DevTools"
    ],
    "tech": [
      "API Enumeration",
      "HTTP Request Analysis",
      "Mass Assignment",
      "Broken Object-Level Authorization"
    ],
    "intro": "El desafío presenta un sistema de rifas donde el usuario `guido` (vendedor) tiene registradas varias ventas, cada una con un campo `esta_pago` que indica si el comprador abonó o no. Entre los compradores figura \"John Backus\", cuya rifa (id 4, número 454) tiene `esta_pago: false`. El objetivo es lograr que ese registro quede marcado como pagado sin que el pago haya ocurrido realmente."
  },
  {
    "slug": "home-banking",
    "group": "utn-frc-ctfs",
    "level": "",
    "path": "utn-frc-ctfs/home-banking",
    "title": "Home Banking",
    "dif": "CTF",
    "fecha": "09/2026",
    "sistema": "Web",
    "acceso": "Análisis de formulario + manipulación del parámetro PIN + SQL Injection",
    "objetivo": "Obtener acceso al Home Banking",
    "tools": [
      "Chrome DevTools",
      "Burp Suite"
    ],
    "tech": [
      "Web Enumeration",
      "HTTP Request Analysis",
      "Parameter Manipulation",
      "SQL Injection",
      "Authentication Bypass"
    ],
    "intro": "El desafío consiste en acceder a una aplicación de Home Banking que solicita un PIN para autenticar al usuario. El objetivo es conseguir acceso al sistema sin conocer el PIN legítimo."
  },
  {
    "slug": "mensaje-cifrado",
    "group": "utn-frc-ctfs",
    "level": "",
    "path": "utn-frc-ctfs/mensaje-cifrado",
    "title": "Mensaje Cifrado",
    "dif": "CTF",
    "fecha": "09/2026",
    "sistema": "Criptografía",
    "acceso": "Criptoanálisis por fuerza bruta sobre cifrado César con alfabeto personalizado",
    "objetivo": "Descifrar el mensaje cifrado con César y obtener el código del desafío",
    "tools": [
      "Python 3"
    ],
    "tech": [
      "Classical Cipher Cryptanalysis",
      "Caesar Cipher",
      "Brute Force",
      "Custom Alphabet Analysis"
    ],
    "intro": "El desafío plantea que María le envía a su novio mensajes cifrados con un cifrado César, usando una clave que solo ellos dos conocen. Se provee el mensaje cifrado (dividido en 9 líneas) y el alfabeto personalizado de 34 símbolos utilizado por María (minúsculas con `ñ` y vocales acentuadas, además de coma, punto y espacio). El objetivo es recuperar el mensaje original."
  },
  {
    "slug": "nsa",
    "group": "utn-frc-ctfs",
    "level": "",
    "path": "utn-frc-ctfs/nsa",
    "title": "NSA",
    "dif": "CTF",
    "fecha": "09/2026",
    "sistema": "Web",
    "acceso": "SQL Injection mediante manipulación del parámetro `type`",
    "objetivo": "Acceder a los proyectos de tipo **APT** con nivel **Top Secret**",
    "tools": [
      "Chrome DevTools",
      "Burp Suite"
    ],
    "tech": [
      "Web Enumeration",
      "HTTP Request Analysis",
      "SQL Injection",
      "Parameter Manipulation",
      "Access Control Bypass"
    ],
    "intro": "El desafío consiste en ayudar a un agente secreto a acceder a proyectos de tipo **APT (Advanced Persistent Threat)**. La aplicación permite consultar proyectos según su tipo mediante un parámetro `type`. Los proyectos APT tienen nivel de acceso **Top Secret**, pero la aplicación los excluye por restricciones de acceso. El objetivo es modificar la consulta para acceder a los proyectos que normalmente no se muestran."
  },
  {
    "slug": "uso-inspector",
    "group": "utn-frc-ctfs",
    "level": "",
    "path": "utn-frc-ctfs/uso-inspector",
    "title": "Uso Inspector",
    "dif": "CTF",
    "fecha": "09/2026",
    "sistema": "Web",
    "acceso": "Análisis del HTML + inspección de peticiones HTTP + manipulación de campo hidden",
    "objetivo": "Obtener el código del desafío",
    "tools": [
      "Chrome DevTools"
    ],
    "tech": [
      "Web Enumeration",
      "HTTP Request Analysis",
      "HTML Inspection",
      "Parameter Manipulation",
      "Client-Side Trust Bypass"
    ],
    "intro": "El desafío consiste en obtener un código generado por la aplicación mediante el análisis de las peticiones HTTP realizadas por el navegador."
  }
];

/* ---------- utilidades de HTML ---------- */
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const md = (s) => esc(s)
  .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
  .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
  .replace(/`([^`]+)`/g, '<span class="hl">$1</span>');
const a = (href, text) => `<a href="${esc(href)}" target="_blank" rel="noopener">${esc(text || href)}</a>`;
const badges = (list) => list.map((t) => `<span class="badge">${esc(t)}</span>`).join('');
const cmdLink = (cmd, text) => `<span class="cmd-link" data-cmd="${esc(cmd)}" role="button" tabindex="0">${esc(text || cmd)}</span>`;
const ul = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;

/* ---------- contenido ---------- */
const file = (render, desc = '') => ({ type: 'file', render, desc });
const dir = (children, intro) => ({ type: 'dir', children, intro });

function writeupFile(w) {
  const short = w.acceso.replace(/`/g, '').split(/[(+]/)[0].trim();
  return file(() => `
    <h2>${esc(w.title)}</h2>
    <p class="meta">${[w.group === 'dockerlabs' ? 'DockerLabs' : 'SoftwareSeguro · UTN FRC', w.dif, w.sistema, w.fecha].filter(Boolean).map(esc).join(' · ')}</p>
    ${w.objetivo ? `<p><span class="tag">[OBJETIVO]</span> ${md(w.objetivo)}</p>` : ''}
    <p><span class="tag">[ACCESO]</span> ${md(w.acceso)}</p>
    <p>${md(w.intro)}</p>
    <h3>Técnicas</h3><p>${badges(w.tech)}</p>
    <h3>Herramientas</h3><p>${badges(w.tools)}</p>
    <p>➔ ${a(`${LINKS.writeupsRepo}/tree/main/${w.path}`, 'Ver writeup completo en GitHub (paso a paso, con capturas)')}</p>
  `, `${w.title} — ${short}`);
}

const docker = (level) => Object.fromEntries(
  WRITEUPS.filter((w) => w.group === 'dockerlabs' && w.level === level).map((w) => [`${w.slug}.md`, writeupFile(w)])
);
const ctfs = Object.fromEntries(
  WRITEUPS.filter((w) => w.group === 'utn-frc-ctfs').map((w) => [`${w.slug}.md`, writeupFile(w)])
);
const countDocker = () => WRITEUPS.filter((w) => w.group === 'dockerlabs').length;
const countCtfs = () => WRITEUPS.filter((w) => w.group === 'utn-frc-ctfs').length;

const FS = dir({
  'sobre_mi.txt': file(() => `
    <h2>Benjamín Castagno Cardone</h2>
    <p><span class="tag">[ACADEMIA]</span> Estudiante de 4.º año de Ingeniería en Sistemas de Información @ UTN FRC</p>
    <p><span class="tag">[ENFOQUE]</span> Ciberseguridad ofensiva y defensiva · Desarrollo full stack · Automatización con IA</p>
    <p><span class="tag">[UBICACIÓN]</span> Córdoba, Argentina</p>
    <p>Me gusta entender cómo funcionan los sistemas por dentro: los construyo, los pongo en producción y los audito.
    Desarrollé sistemas que hoy usan comercios reales y practico seguridad de forma constante en laboratorios y CTFs,
    documentando cada resolución.</p>
    <div>
      <span class="stat"><b>21 / 168</b><span>HackLab 2026</span></span>
      <span class="stat"><b>${countDocker()}</b><span>máquinas DockerLabs</span></span>
      <span class="stat"><b>${countCtfs()}</b><span>CTFs UTN documentados</span></span>
    </div>
    <p class="muted">Siguiente: ${cmdLink('cd ~/ciberseguridad && ls', 'cd ciberseguridad')} · ${cmdLink('cd ~/proyectos && ls', 'cd proyectos')} · ${cmdLink('cat ~/contacto.sh', 'contacto')}</p>
  `),

  ciberseguridad: dir({
    'hacklab-2026.txt': file(() => `
      <h2>HackLab 2026 — Puesto 21 de 168 equipos</h2>
      <p class="meta">UTN FRC · 10 y 11 de octubre de 2026 · Competencia interuniversitaria (Argentina y México)</p>
      <div>
        <span class="stat"><b>#21</b><span>de 168 equipos</span></span>
        <span class="stat"><b>13%</b><span>superior de la tabla</span></span>
        <span class="stat"><b>13</b><span>desafíos resueltos</span></span>
        <span class="stat"><b>490</b><span>puntos</span></span>
        <span class="stat"><b>30+ h</b><span>de CTF</span></span>
      </div>
      <p>Participé con mi equipo <b>Phishing Club</b> (UTN Córdoba). Desafíos de temáticas muy distintas, donde muchas veces
      había que combinar varias ideas para llegar a la flag, como un repositorio filtrado, un secreto escondido en un LLM
      y aplicaciones web vulnerables.</p>
      <p>Lo que más me llevo: trabajar en equipo bajo presión, repartiendo desafíos y compartiendo avances durante toda la competencia.</p>
    `),
    dockerlabs: dir({
      'muy-facil': dir(docker('muy-facil')),
      facil: dir(docker('facil')),
      'README.txt': file(() => `
        <h2>DockerLabs</h2>
        <p>Máquinas vulnerables resueltas en entornos controlados, documentando el proceso completo: reconocimiento,
        enumeración, explotación y escalada de privilegios.</p>
        <p>Entrá a una dificultad: ${cmdLink('cd ~/ciberseguridad/dockerlabs/muy-facil && ls', 'muy-facil/')} · ${cmdLink('cd ~/ciberseguridad/dockerlabs/facil && ls', 'facil/')}</p>
      `),
    }),
    'utn-ctfs': dir(ctfs),
    'disclaimer.txt': file(() => `<p>Todas las actividades documentadas se realizaron en entornos de laboratorio autorizados y controlados, con fines educativos.</p>`),
  }),

  proyectos: dir({
    'tiko.md': file(() => `
      <h2>Tiko — Punto de venta en la nube</h2>
      <p class="meta">Producto propio · 2026 – actualidad · ${a(LINKS.tiko, 'tikoapp.com.ar')}</p>
      <p>Sistema de punto de venta para kioscos, almacenes y verdulerías, desarrollado con IA (Claude) bajo mi dirección.
      Reemplazó el sistema de caja de un comercio en funcionamiento manteniendo sus procesos, y hoy está en uso real.</p>
      ${ul([
        'Caja <b>offline-first</b> para Windows (Spring Boot + H2) que sigue vendiendo sin internet y sincroniza con la nube.',
        'Migración de datos desde Excel/CSV y de una base local a la nube sin pérdida de información.',
        'Servidor Linux (Ubuntu en DigitalOcean) publicado con <b>Cloudflare Tunnel sin puertos abiertos</b>, firewall y backups diarios.',
        'Seguridad: licencias y actualizaciones firmadas, secretos fuera del código, descuentos autorizados con PIN y auditoría.',
        'Integración con hardware: balanza por puerto serie, tickets térmicos y etiquetas EAN-13.',
      ])}
      <p>${badges(['Java 17', 'Spring Boot', 'H2', 'JavaScript', '.NET (WebView2)', 'Linux', 'Cloudflare', 'Claude'])}</p>
    `),
    'onda-verde.md': file(() => `
      <h2>Onda Verde — Tienda online y panel de gestión</h2>
      <p class="meta">Freelance · Octubre 2026 – actualidad · ${a(LINKS.ondaVerde, 'onda-verde.pages.dev')}</p>
      <p>PWA para un comercio de alimentos con más de 1.100 productos: los clientes arman su pedido desde el celular y lo envían por WhatsApp.</p>
      ${ul([
        'Panel que importa el Excel del sistema de cobro sin pisar los ajustes manuales.',
        'Buscador tolerante a errores, “Tengo mi lista” (lista escrita → pedido) y checkout en 3 pasos.',
        '<b>Row Level Security</b> en PostgreSQL y credenciales fuera del repositorio.',
        'Tests unitarios (Vitest) y E2E (Playwright), con pull requests y entorno de prueba.',
      ])}
      <p>${badges(['React', 'Vite', 'Supabase', 'PostgreSQL', 'Cloudflare Pages', 'Vitest', 'Playwright'])}</p>
    `),
    'alarma-esp32.md': file(() => `
      <h2>Alarma IoT con ESP32</h2>
      <p class="meta">Proyecto personal · En desarrollo</p>
      <p>Sistema de alarma para vivienda y comercio con sensores magnéticos y de movimiento, programado en C++.</p>
      ${ul([
        'Máquina de estados (desactivada, activada, margen de entrada, disparada) con temporización no bloqueante.',
        '<b>Detección de sabotaje</b> por corte de cable usando resistencias pull-up internas.',
        'Código único con configuración por sitio, pensado para múltiples instalaciones.',
        'Próximo: control y avisos por Telegram y teclado inalámbrico con ESP-NOW.',
      ])}
      <p>${badges(['C++', 'ESP32', 'Arduino', 'PlatformIO', 'Wokwi'])}</p>
    `),
  }),

  experiencia: dir({
    'massimo-dutti.txt': file(() => `
      <h2>Desarrollador Full Stack — Massimo Dutti (Grupo Inditex)</h2>
      <p class="meta">Marzo 2024 – Octubre 2025 · Remoto</p>
      ${ul([
        'Desarrollo y mantenimiento del túnel de compra (checkout) del ecommerce, del carrito a la confirmación del pedido.',
        'Frontend con JavaScript y TypeScript; servicios backend con Java y Spring Boot.',
        'Equipo Scrum distribuido: sprints, dailies, planning, retrospectivas y revisión de código.',
      ])}
    `),
    'tiko.txt': file(() => `<h2>Desarrollador Full Stack — Tiko</h2><p class="meta">2026 – actualidad</p><p>Producto propio en producción. Detalle en ${cmdLink('cat ~/proyectos/tiko.md', 'proyectos/tiko.md')}.</p>`),
    'onda-verde.txt': file(() => `<h2>Desarrollador Full Stack — Onda Verde</h2><p class="meta">Octubre 2026 – actualidad · Freelance</p><p>Detalle en ${cmdLink('cat ~/proyectos/onda-verde.md', 'proyectos/onda-verde.md')}.</p>`),
  }),

  'skills.txt': file(() => `
    <h2>Habilidades</h2>
    <h3>Ciberseguridad</h3><p>${badges(['Reconocimiento y enumeración', 'Seguridad web', 'SQLi', 'XSS', 'IDOR', 'Escalada de privilegios', 'Hardening Linux', 'Control de accesos'])}</p>
    <h3>Herramientas</h3><p>${badges(['Kali Linux', 'Nmap', 'Burp Suite', 'Gobuster', 'ffuf', 'Hydra', 'Metasploit', 'Nessus', 'Wireshark', 'LinPEAS'])}</p>
    <h3>Redes e infraestructura</h3><p>${badges(['TCP/IP', 'DNS', 'ACL', 'Firewalls', 'VPN', 'Linux (Ubuntu, systemd)', 'Cloudflare Tunnel', 'DigitalOcean'])}</p>
    <h3>Desarrollo</h3><p>${badges(['Java', 'Spring Boot', 'JavaScript', 'TypeScript', 'React', 'SQL', 'PostgreSQL', 'C++', 'Git'])}</p>
    <h3>IA aplicada</h3><p>${badges(['Claude', 'Migración de sistemas con IA', 'Automatización de procesos'])}</p>
  `),

  'certs.txt': file(() => `
    <h2>Formación y certificaciones</h2>
    ${ul([
      '<b>Ingeniería en Sistemas de Información</b> — UTN Facultad Regional Córdoba · 2022 – actualidad (4.º año)',
      '<b>Cisco Certified Support Technician (CCST) – Ciberseguridad</b> — Cisco Networking Academy · 2025',
      '<b>Analista en Ciberseguridad</b> — Cisco / UTN FRC',
      '<b>Introducción a la Ciberseguridad</b> — Cisco Networking Academy',
      '<b>Network Technician Career Path: Networking Basics</b> — Cisco Networking Academy · en curso',
      '<b>TryHackMe</b> — formación práctica orientada a SOC y seguridad defensiva',
    ])}
  `),

  'contacto.sh': file(() => `
    <p class="ok">[+] Ejecutando contacto.sh ...</p>
    <h2>¿Hablamos?</h2>
    ${ul([
      `LinkedIn: ${a(LINKS.linkedin, 'linkedin.com/in/benjacasta1')}`,
      `Email: <a href="mailto:${LINKS.email}">${LINKS.email}</a>`,
      `GitHub: ${a(LINKS.github, 'github.com/benjacasta1')}`,
      `Writeups: ${a(LINKS.writeupsRepo, 'github.com/benjacasta1/benjacasta1-portfolio')}`,
    ])}
    <p class="muted">Estoy buscando mi primera oportunidad en ciberseguridad o desarrollo. ¡Escribime!</p>
  `),
});

const DESCS = {
  'sobre_mi.txt': 'quién soy', 'skills.txt': 'habilidades técnicas', 'certs.txt': 'formación y certificaciones',
  'contacto.sh': 'LinkedIn, mail y GitHub', 'hacklab-2026.txt': 'puesto 21 de 168 equipos', 'README.txt': 'qué hay en esta carpeta',
  'disclaimer.txt': 'entornos autorizados', 'tiko.md': 'punto de venta en producción', 'onda-verde.md': 'tienda online + panel',
  'alarma-esp32.md': 'IoT en C++', 'massimo-dutti.txt': 'checkout del ecommerce · 2024–2025', 'tiko.txt': 'producto propio', 'onda-verde.txt': 'freelance',
};

/* ---------- sistema de archivos ---------- */
let cwd = [];
let cleanMode = true; // limpia la pantalla en cada comando (más cómodo para reclutadores)
const cmdHistory = [];
let histIdx = 0;

const pathStr = (parts) => (parts.length ? `~/${parts.join('/')}` : '~');

function resolve(input) {
  if (!input || input === '~') return [];
  let parts = input.startsWith('~') ? [] : input.startsWith('/') ? [] : [...cwd];
  input.replace(/^~\/?/, '').replace(/^\//, '').split('/').forEach((seg) => {
    if (!seg || seg === '.') return;
    if (seg === '..') parts.pop();
    else parts.push(seg);
  });
  return parts;
}

function getNode(parts) {
  let node = FS;
  for (const p of parts) {
    if (!node || node.type !== 'dir' || !node.children[p]) return null;
    node = node.children[p];
  }
  return node;
}

/* Busca un nodo aceptando nombres sin extensión (skills -> skills.txt) y sin distinguir mayúsculas */
function findPath(input) {
  const parts = resolve(input);
  let node = FS;
  const fixed = [];
  for (const raw of parts) {
    if (!node || node.type !== 'dir') return null;
    const names = Object.keys(node.children);
    const low = raw.toLowerCase().replace(/\/$/, '');
    const hit = names.find((n) => n.toLowerCase() === low)
      || names.find((n) => n.toLowerCase().replace(/\.(txt|md|sh)$/, '') === low);
    if (!hit) return input && !input.includes('/') && !input.startsWith('.') ? searchAll(raw) : null;
    fixed.push(hit);
    node = node.children[hit];
  }
  return { parts: fixed, node };
}

/* Si no está en la carpeta actual, lo busca en todo el portfolio (ej: "cd dockerlabs" desde ~) */
function searchAll(raw) {
  const low = raw.toLowerCase().replace(/\/$/, '');
  const hits = [];
  (function walk(node, parts) {
    for (const [n, child] of Object.entries(node.children)) {
      const p = [...parts, n];
      if (n.toLowerCase() === low || n.toLowerCase().replace(/\.(txt|md|sh)$/, '') === low) hits.push({ parts: p, node: child });
      if (child.type === 'dir') walk(child, p);
    }
  })(FS, []);
  return hits.length === 1 ? hits[0] : null;
}

function openPath(found) {
  // carpeta -> entrar y listar; archivo -> ir a su carpeta y mostrarlo
  if (found.node.type === 'dir') { cwd = found.parts; updatePrompt(); return listing(found.parts); }
  cwd = found.parts.slice(0, -1); updatePrompt();
  return found.node.render();
}

function listing(parts) {
  const node = getNode(parts);
  const names = Object.keys(node.children).sort((x, y) => {
    const dx = node.children[x].type === 'dir', dy = node.children[y].type === 'dir';
    return dx === dy ? x.localeCompare(y) : dx ? -1 : 1;
  });
  const base = pathStr(parts);
  const intro = parts.length ? '' : `${banner()}<p class="muted" style="margin:10px 0 6px">Elegí una carpeta o un archivo:</p>`;
  const rows = names.map((n) => {
    const child = node.children[n];
    if (child.type === 'dir') {
      const count = Object.keys(child.children).length;
      return `<li><span class="muted">drwxr-xr-x</span>  ${cmdLink(`cd ${base}/${n} && ls`, `${n}/`)} <span class="muted">(${count})</span></li>`;
    }
    const desc = child.desc || DESCS[n] || '';
    return `<li><span class="muted">-rw-r--r--</span>  ${cmdLink(`cat ${base}/${n}`, n)}${desc ? ` <span class="muted">— ${esc(desc)}</span>` : ''}</li>`;
  });
  return `${intro}<ul class="ls">${rows.join('')}</ul><p class="muted">Hacé clic en una carpeta para entrar o en un archivo para abrirlo.</p>`;
}

function tree(node, prefix = '') {
  const names = Object.keys(node.children);
  return names.map((n, i) => {
    const last = i === names.length - 1;
    const child = node.children[n];
    const line = `${prefix}${last ? '└── ' : '├── '}${child.type === 'dir' ? `<span class="ok">${esc(n)}/</span>` : esc(n)}`;
    return child.type === 'dir' ? `${line}\n${tree(child, prefix + (last ? '    ' : '│   '))}` : line;
  }).join('\n');
}

/* ---------- comandos ---------- */
const HELP = [
  ['inicio', 'vuelve a la pantalla principal'],
  ['ls [carpeta]', 'lista el contenido de la carpeta actual'],
  ['cd &lt;carpeta&gt;', 'entra a una carpeta (cd .. para volver, cd para ir al inicio)'],
  ['cat &lt;archivo&gt;', 'muestra un archivo'],
  ['tree', 'muestra todo el portfolio como árbol'],
  ['pwd', 'muestra en qué carpeta estás'],
  ['whoami', 'quién soy'],
  ['hacklab', 'resultado en el HackLab 2026'],
  ['writeups', 'máquinas de DockerLabs y CTFs de la UTN'],
  ['proyectos', 'proyectos en producción'],
  ['experiencia', 'experiencia laboral'],
  ['skills', 'habilidades técnicas'],
  ['certs', 'formación y certificaciones'],
  ['contacto', 'cómo contactarme'],
  ['clear', 'limpia la pantalla'],
  ['historial', 'activa o desactiva el modo que conserva todo lo anterior en pantalla'],
];

const SHORTCUTS = {
  inicio: 'cd ~ && ls',
  whoami: 'cd ~ && cat sobre_mi.txt',
  hacklab: 'cd ~/ciberseguridad && cat hacklab-2026.txt',
  writeups: 'cd ~/ciberseguridad && ls',
  proyectos: 'cd ~/proyectos && ls',
  experiencia: 'cd ~/experiencia && cat massimo-dutti.txt',
  skills: 'cd ~ && cat skills.txt',
  certs: 'cd ~ && cat certs.txt',
  contacto: 'cd ~ && cat contacto.sh',
};

const COMMANDS = {
  help: () => `<div class="help-grid">${HELP.map(([c, d]) => `<span class="c" data-cmd="${c.split(' ')[0]}">${c}</span><span class="d">${d}</span>`).join('')}</div>
    <p class="muted" style="margin-top:8px">Atajos: Tab autocompleta · ↑ ↓ recorren el historial.</p>`,
  ls: (args) => {
    const f = findPath(args[0] || '.');
    if (!f) return `<p class="err">ls: no existe '${esc(args[0])}'</p>${hint()}`;
    if (f.node.type === 'file') return `<p>${esc(f.parts[f.parts.length - 1])}</p>`;
    return listing(f.parts);
  },
  cd: (args) => {
    if (!args[0] || args[0] === '/' || args[0] === '~') { cwd = []; updatePrompt(); return ''; }
    const f = findPath(args[0]);
    if (!f) return `<p class="err">cd: no existe '${esc(args[0])}'</p>${hint()}`;
    if (f.node.type === 'dir') { cwd = f.parts; updatePrompt(); return ''; }
    return `<p class="muted">'${esc(f.parts[f.parts.length - 1])}' es un archivo, así que lo abro:</p>${openPath(f)}`;
  },
  cat: (args) => {
    if (!args[0]) return '<p class="err">cat: indicá un archivo. Ej: cat sobre_mi.txt</p>';
    const f = findPath(args[0]);
    if (!f) return `<p class="err">cat: no existe '${esc(args[0])}'</p>${hint()}`;
    if (f.node.type === 'dir') return `<p class="muted">'${esc(args[0])}' es una carpeta, así que entro:</p>${openPath(f)}`;
    return f.node.render();
  },
  open: (args) => COMMANDS.cat(args),
  pwd: () => `<p>/home/benja${cwd.length ? '/' + cwd.map(esc).join('/') : ''}</p>`,
  tree: () => `<pre class="out-tree">${esc('~')}\n${tree(FS)}</pre>`,
  clear: () => { output.innerHTML = ''; return null; },
  echo: (args) => `<p>${esc(args.join(' '))}</p>`,
  date: () => `<p>${esc(new Date().toLocaleString('es-AR'))}</p>`,
  history: () => `<p>${cmdHistory.map((h, i) => `${i + 1}  ${esc(h)}`).join('<br>')}</p>`,
  neofetch: () => banner(),
  historial: () => {
    cleanMode = !cleanMode;
    renderCrumbs();
    return cleanMode
      ? '<p class="ok">Modo limpio activado: la pantalla se limpia en cada comando.</p>'
      : '<p class="ok">Modo historial activado: se conserva todo lo anterior, como una terminal real.</p>';
  },
  sudo: () => '<p class="err">benja no está en el archivo sudoers. Este incidente será reportado. 😉</p>',
  exit: () => '<p class="muted">No te vayas todavía: probá <span class="hl">contacto</span>.</p>',
  rm: () => '<p class="err">rm: operación no permitida. Buen intento.</p>',
};

/* ---------- render ---------- */
const output = document.getElementById('output');
const input = document.getElementById('cmd');
const form = document.getElementById('prompt-form');
const terminal = document.getElementById('terminal');
const titleEl = document.querySelector('.title');
const ps1El = document.querySelector('.prompt-line .ps1');

const ps1Html = () => `<span class="u">benja</span>@<span class="h">portfolio</span>:<span class="p">${esc(pathStr(cwd))}</span>$`;

const crumbsEl = document.getElementById('crumbs');

function renderCrumbs() {
  const segs = [`<button class="crumb" data-cmd="inicio">⌂ inicio</button>`];
  cwd.forEach((seg, i) => {
    const target = pathStr(cwd.slice(0, i + 1));
    segs.push(`<span class="sep">/</span><button class="crumb" data-cmd="cd ${esc(target)} && ls">${esc(seg)}</button>`);
  });
  const back = cwd.length
    ? `<button class="crumb back" data-cmd="cd ${esc(pathStr(cwd.slice(0, -1)))} && ls">← volver</button>`
    : '';
  crumbsEl.innerHTML = `<div class="trail">${segs.join('')}</div>
    <div class="crumb-actions">${back}<button class="crumb mode" data-cmd="historial" title="Cambiar entre pantalla limpia e historial completo">${cleanMode ? 'pantalla limpia' : 'historial completo'}</button></div>`;
}

function updatePrompt() {
  renderCrumbs();
  ps1El.innerHTML = ps1Html();
  titleEl.textContent = `benja@portfolio: ${pathStr(cwd)}`;
  const hash = cwd.length ? `#/${cwd.join('/')}` : '#/';
  if (location.hash !== hash) window.history.replaceState(null, '', hash);
}

function print(cmd, html) {
  const block = document.createElement('div');
  block.className = 'block';
  if (cmd !== null) block.innerHTML = `<p class="cmd-echo"><span class="ps1">${ps1Html()}</span>${esc(cmd)}</p>`;
  if (html) {
    const out = document.createElement('div');
    out.className = 'out';
    out.innerHTML = html;
    block.appendChild(out);
  }
  output.appendChild(block);
  scrollToBlock(block);
}

const ALIASES = {
  cert: 'certs', certificaciones: 'certs', certificados: 'certs', certificacion: 'certs',
  skill: 'skills', habilidades: 'skills', stack: 'skills',
  contact: 'contacto', contactame: 'contacto', email: 'contacto', mail: 'contacto', linkedin: 'contacto',
  proyecto: 'proyectos', projects: 'proyectos',
  exp: 'experiencia', trabajo: 'experiencia', experience: 'experiencia',
  writeup: 'writeups', maquinas: 'writeups', machines: 'writeups', ctf: 'writeups', ctfs: 'writeups', dockerlabs: 'writeups',
  about: 'whoami', home: 'inicio', volver: 'inicio', menu: 'inicio', sobremi: 'whoami', 'sobre_mi': 'whoami', yo: 'whoami',
  ayuda: 'help', '?': 'help', dir: 'ls', ll: 'ls', 'ls -l': 'ls', cls: 'clear',
};

function hint() {
  return `<p class="muted">Tip: escribí ${cmdLink('ls')} para ver qué hay acá o ${cmdLink('help')} para ver los comandos.</p>`;
}

function runSingle(line) {
  let [name, ...args] = line.trim().split(/\s+/);
  if (!name) return '';
  let lower = name.toLowerCase();
  if (ALIASES[lower]) { lower = ALIASES[lower]; name = lower; }
  if (SHORTCUTS[lower] && !args.length) return run(SHORTCUTS[lower], true);
  const fn = COMMANDS[lower];
  if (!fn) {
    // si escribieron el nombre de una carpeta o archivo, lo abrimos
    const f = !args.length && findPath(name);
    if (f) return openPath(f);
    return `<p class="err">${esc(name)}: comando no encontrado.</p>${hint()}`;
  }
  return fn(args);
}

function run(line, nested = false) {
  const parts = line.split('&&').map((s) => s.trim()).filter(Boolean);
  let html = '';
  for (const p of parts) {
    const before = ps1Html();
    const res = runSingle(p);
    if (res === null) return null;
    // en atajos, mostramos cada comando real para que se vea el movimiento por carpetas
    if (nested) {
      print(null, `<p class="cmd-echo"><span class="ps1">${before}</span>${esc(p)}</p>${res || ''}`);
    } else {
      html += res || '';
    }
  }
  return nested ? '' : html;
}

function execute(line, { record = true } = {}) {
  const trimmed = line.trim();
  if (cleanMode && trimmed) output.innerHTML = '';
  if (record && trimmed) { cmdHistory.push(trimmed); histIdx = cmdHistory.length; }
  let lower = trimmed.split(/\s+/)[0]?.toLowerCase();
  if (ALIASES[lower]) lower = ALIASES[lower];
  if (SHORTCUTS[lower] && trimmed.split(/\s+/).length === 1) {
    if (cleanMode) { execute(SHORTCUTS[lower], { record: false }); return; }
    print(trimmed, '');
    run(SHORTCUTS[lower], true);
    return;
  }
  const before = ps1Html();
  const res = run(trimmed);
  if (res === null) return;
  const block = document.createElement('div');
  block.className = 'block';
  block.innerHTML = `<p class="cmd-echo"><span class="ps1">${before}</span>${esc(trimmed)}</p>`;
  if (res) {
    const out = document.createElement('div');
    out.className = 'out';
    out.innerHTML = res;
    block.appendChild(out);
  }
  output.appendChild(block);
  scrollToBlock(block);
}

/* Si la salida es más alta que la pantalla, mostramos su comienzo; si no, vamos al final */
function scrollToBlock(block) {
  if (cleanMode) { terminal.scrollTop = 0; return; }
  const top = block.offsetTop - terminal.offsetTop - 8;
  const fits = block.offsetHeight + 60 < terminal.clientHeight;
  terminal.scrollTop = fits ? terminal.scrollHeight : top;
}

/* ---------- autocompletado ---------- */
function complete(value) {
  const tokens = value.split(/\s+/);
  if (tokens.length === 1) {
    const all = [...new Set([...Object.keys(COMMANDS), ...Object.keys(SHORTCUTS)])];
    const m = all.filter((c) => c.startsWith(tokens[0]));
    return m.length === 1 ? `${m[0]} ` : value;
  }
  const last = tokens[tokens.length - 1];
  const slash = last.lastIndexOf('/');
  const dirPart = slash >= 0 ? last.slice(0, slash + 1) : '';
  const namePart = slash >= 0 ? last.slice(slash + 1) : last;
  const node = getNode(resolve(dirPart || '.'));
  if (!node || node.type !== 'dir') return value;
  const m = Object.keys(node.children).filter((n) => n.startsWith(namePart));
  if (m.length !== 1) return value;
  const child = node.children[m[0]];
  tokens[tokens.length - 1] = dirPart + m[0] + (child.type === 'dir' ? '/' : '');
  return tokens.join(' ');
}

/* ---------- eventos ---------- */
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const v = input.value;
  input.value = '';
  execute(v);
});

input.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') { e.preventDefault(); input.value = complete(input.value); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); if (histIdx > 0) input.value = cmdHistory[--histIdx]; }
  else if (e.key === 'ArrowDown') { e.preventDefault(); histIdx = Math.min(cmdHistory.length, histIdx + 1); input.value = cmdHistory[histIdx] || ''; }
  else if (e.key === 'l' && e.ctrlKey) { e.preventDefault(); output.innerHTML = ''; }
});

document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-cmd]');
  if (t) { execute(t.dataset.cmd); if (window.matchMedia('(min-width: 761px)').matches) input.focus(); return; }
  if (e.target.closest('#terminal') && !window.getSelection().toString() && !e.target.closest('a')) input.focus();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target.matches('.cmd-link')) execute(e.target.dataset.cmd);
});

window.addEventListener('hashchange', () => {
  const parts = resolve('~/' + decodeURIComponent(location.hash.replace(/^#\/?/, '')));
  const node = getNode(parts);
  if (node && node.type === 'dir' && pathStr(parts) !== pathStr(cwd)) execute(`cd ${pathStr(parts)} && ls`, { record: false });
});

/* ---------- inicio ---------- */
function banner() {
  const art = [
    ' ____                 _       ',
    '| __ )  ___ _ __     (_) __ _ ',
    "|  _ \\ / _ \\ '_ \\    | |/ _` |",
    '| |_) |  __/ | | |   | | (_| |',
    '|____/ \\___|_| |_|  _/ |\\__,_|',
    '                   |__/       ',
  ].join('\n');
  return `<pre class="ascii">${esc(art)}</pre>
    <p><span class="ok">Benjamín Castagno Cardone</span> · Ciberseguridad &amp; Desarrollo · Córdoba, AR</p>
    <p><span class="tag">uni</span>     Ingeniería en Sistemas · UTN FRC (4.º año)</p>
    <p><span class="tag">hacklab</span> Puesto 21 de 168 equipos · HackLab 2026</p>
    <p><span class="tag">labs</span>    ${countDocker()} máquinas DockerLabs · ${countCtfs()} CTFs documentados</p>
    <p><span class="tag">prod</span>    Tiko y Onda Verde, sistemas en uso real</p>`;
}

function boot() {
  const start = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
  if (start) {
    const parts = resolve('~/' + start);
    const node = getNode(parts);
    if (node && node.type === 'dir') { execute(`cd ${pathStr(parts)} && ls`, { record: false }); return; }
  }
  updatePrompt();
  execute('ls', { record: false });
}

boot();
if (window.matchMedia('(min-width: 761px)').matches) input.focus();
