import { Room } from "../types";

export const MUSEUM_DATA: Room[] = [
  {
    id: "evolution",
    title: "1. Evolución del Voto y Métodos de Conteo",
    description: "Documentación sobre cómo ha cambiado la forma de votar y contar sufragios en México.",
    exhibits: [
      {
        id: "sistemas-electorales",
        title: "Sistemas Electorales (Origen y Evolución)",
        description: "Desde las reformas decimonónicas hasta la modernidad.",
        content: `El sistema electoral mexicano ha pasado por múltiples transformaciones. En el siglo XIX, prevalecía el **voto indirecto** y los padrones improvisados. 
        
La reforma de 1963 introdujo los "diputados de partido" y la reforma de 1977 marcó un hito en la apertura democrática, pasando de un sistema mayoritario puro a uno mixto.`,
        category: "evolution",
        sources: ["UNAM - Estudios Académicos", "INEHRM"]
      },
      {
        id: "identidad-seguridad",
        title: "Identidad y Seguridad: La Credencial",
        description: "La transición tecnológica del padrón electoral.",
        content: `De un simple "Comprobante de Inscripción" sin medidas de seguridad, México transitó a la **credencial con fotografía** actual. 
        
Innovaciones como la tinta indeleble y las boletas foliadas con múltiples candados de seguridad han sido fundamentales para combatir la desconfianza ciudadana historica.`,
        category: "evolution",
        sources: ["La democracia no se toca"]
      }
    ]
  },
  {
    id: "frauds",
    title: "2. Fraudes, Manipulaciones y Conflictos",
    description: "Análisis de los puntos más oscuros de la historia electoral mexicana.",
    exhibits: [
      {
        id: "caida-sistema-1988",
        title: "La 'Caída del Sistema' de 1988",
        description: "El evento que cambió la percepción de las elecciones en México.",
        content: `Durante la jornada electoral de 1988, mientras se realizaba el conteo de votos que inicialmente favorecía a Cuauhtémoc Cárdenas, el sistema de cómputo del gobierno se detuvo. 
        
Al 'restablecerse', los resultados favorecían a Carlos Salinas de Gortari. Este evento es el símbolo máximo de la manipulación electoral del siglo XX.`,
        category: "frauds",
        year: "1988",
        sources: ["El voto en México: ayer y hoy", "Revista Mexicana de Estudios Electorales"]
      },
      {
        id: "mitologia-fraude",
        title: "Mitología del Fraude",
        description: "Términos comunes para prácticas ilegales.",
        content: `En esta sección documentamos técnicas que marcaron épocas:
- **Ratón Loco:** Hacer que el votante no encuentre su casilla.
- **Carrusel:** Votación múltiple de las mismas personas.
- **Urna Embarazada:** Depositar boletas prevotadas antes de abrir la casilla.`,
        category: "frauds",
        sources: ["FEPADE"]
      }
    ]
  },
  {
    id: "transition",
    title: "3. Transición, Alternancia y el 'Caso Morena'",
    description: "De la hegemonía del PRI a la pluralidad de fuerzas actuales.",
    exhibits: [
      {
        id: "alternancia-2000",
        title: "Hito de la Alternancia: Fox 2000",
        description: "El fin de 71 años de hegemonía del PRI.",
        content: `La victoria de Vicente Fox en el año 2000 funcionó como un 'referéndum' contra la continuidad del partido hegemónico. 
        
Este resultado fue precedido por el crecimiento de la oposición en 1997, cuando el PRI perdió por primera vez la mayoría absoluta en el Congreso.`,
        category: "transition",
        year: "2000",
        sources: ["Voto en México - Análisis Académico"]
      },
      {
        id: "triunfo-morena-2018",
        title: "El Triunfo de Morena (2018)",
        description: "Reconfiguración del régimen y consolidación de una nueva fuerza.",
        content: `Las elecciones de 2018 representaron un cambio profundo en la geografía política del país. 
        
El triunfo aplastante de Andrés Manuel López Obrador no solo llevó a la presidencia a una fuerza de izquierda, sino que reconfiguró el sistema de partidos, debilitando a los bloques tradicionales y estableciendo una nueva hegemonía política que se consolidó en 2024 con la llegada de la primera presidenta.`,
        category: "transition",
        year: "2018",
        sources: ["INE", "Revista Mexicana de Estudios Electorales"]
      }
    ]
  },
  {
    id: "tragedies",
    title: "4. Eventos Trágicos y Movimientos Sociales",
    description: "El costo humano y social de la lucha por la democracia.",
    exhibits: [
      {
        id: "memorial-68",
        title: "Memorial del 68",
        description: "El movimiento estudiantil como motor de cambio.",
        content: `El movimiento estudiantil de 1968 fue un punto de quiebre. La respuesta violenta del Estado no solo generó una tragedia nacional, sino que sembró la semilla de la necesidad histórica de reformas que permitieran la pluralidad política fuera de las instituciones oficiales.`,
        category: "tragedies",
        year: "1968",
        sources: ["Memorial del 68 - INE"]
      },
      {
        id: "magnicidios",
        title: "Magnicidios Electorales",
        description: "Asesinatos que marcaron el rumbo del país.",
        content: `La violencia ha truncado trayectorias políticas clave:
- **Álvaro Obregón (1928):** Asesinado siendo presidente electo.
- **Luis Donaldo Colosio (1994):** Candidato presidencial asesinado en plena campaña, generando una crisis de estabilidad nacional.`,
        category: "tragedies",
        sources: ["INEHRM"]
      }
    ]
  },
  {
    id: "inclusion",
    title: "5. Inclusión y el Voto Femenino",
    description: "La lucha por el sufragio universal y la paridad de género.",
    exhibits: [
      {
        id: "primer-voto-femenino",
        title: "Lucha por el Sufragio: Matilde Hidalgo",
        description: "El camino hacia 1953.",
        content: `Aunque el derecho pleno se reconoció federalmente en 1953, figuras como **Matilde Hidalgo de Procel** en 1924 abrieron brecha. 
        
La lucha fue larga y enfrentó visiones conservadoras que temían el impacto del voto femenino en la estructura social.`,
        category: "inclusion",
        year: "1953",
        sources: ["Estudio sobre mujeres indígenas y sufragio"]
      },
      {
        id: "paridad-actual",
        title: "Paridad Actual y Primera Presidenta",
        description: "El cierre de la brecha de género en el poder ejecutivo.",
        content: `En 2024, México alcanzó un hito histórico con la elección de su primera mujer presidenta. 
        
Este evento corona décadas de lucha por la **paridad en todo**, desde las alcaldías locales hasta la máxima magistratura del país.`,
        category: "inclusion",
        year: "2024",
        sources: ["Sistema de Consulta del INE"]
      }
    ]
  }
];
