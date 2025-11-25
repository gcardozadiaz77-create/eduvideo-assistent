import { VideoResource, Area } from '../types';

export const VIDEO_DATABASE: VideoResource[] = [
  // Matemáticas
  {
    id: "mat-001",
    title: "Introducción a las Fracciones",
    description: "Explicación básica de qué es una fracción, numerador y denominador con ejemplos visuales de pizza.",
    area: Area.MATEMATICAS,
    grade: "Grado 4, Grado 5",
    topic: "Fracciones",
    tags: ["números", "partes", "matemáticas básicas"],
    url: "https://www.youtube.com/watch?v=8ZFGPzBBFyg",
    thumbnail: "https://i.ytimg.com/vi/8ZFGPzBBFyg/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLAtuHFft83PwO4MLEYVoUvhZgtq0A"
  },
  {
    id: "mat-002",
    title: "Operaciones con Fracciones Heterogéneas",
    description: "Cómo sumar y restar fracciones con diferente denominador utilizando el método del mínimo común múltiplo.",
    area: Area.MATEMATICAS,
    grade: "Grado 6, Grado 7",
    topic: "Fracciones",
    tags: ["suma", "resta", "mcm", "algebra"],
    url: "https://www.youtube.com/watch?v=flj6h73Axn8",
    thumbnail: "https://i.ytimg.com/vi/flj6h73Axn8/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLDSOvwZDOal3_DMZcsv33DgsluSVA"
  },
  {
    id: "mat-003",
    title: "Teorema de Pitágoras: Concepto y Aplicación",
    description: "Demostración geométrica del teorema y ejercicios prácticos para hallar la hipotenusa.",
    area: Area.MATEMATICAS,
    grade: "Grado 8, Grado 9",
    topic: "Geometría",
    tags: ["triangulos", "rectangulos", "hipotenusa"],
    url: "https://www.youtube.com/watch?v=nGS1glnproM",
    thumbnail: "https://i.ytimg.com/vi/nGS1glnproM/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLDQaBbv4E6LLDX3wUzzssQ9ppJBgg"
  },
  
  // Ciencias Naturales
  {
    id: "nat-001",
    title: "La Fotosíntesis para Niños",
    description: "Proceso mediante el cual las plantas fabrican su propio alimento. Explicación sencilla.",
    area: Area.CIENCIAS_NATURALES,
    grade: "Grado 3, Grado 4, Grado 5",
    topic: "Botánica",
    tags: ["plantas", "sol", "clorofila"],
    url: "https://www.youtube.com/watch?v=X2Z-0e5maKw",
    thumbnail: "https://i.ytimg.com/vi/X2Z-0e5maKw/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLA8PLn16JTVbuDBR5ZNlk69q_dbng"
  },
  {
    id: "nat-002",
    title: "La Célula Eucariota vs Procariota",
    description: "Diferencias estructurales y funcionales entre los tipos de células.",
    area: Area.CIENCIAS_NATURALES,
    grade: "Grado 6, Grado 7",
    topic: "Biología Celular",
    tags: ["célula", "núcleo", "biología"],
    url: "https://www.youtube.com/watch?v=X5k4eAQqicM",
    thumbnail: "https://i.ytimg.com/vi/X5k4eAQqicM/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLBK0xOhWQBp4XK4cAMYrOwhTlA7gQ"
  },
  {
    id: "nat-003",
    title: "Reacciones Químicas: Balanceo de Ecuaciones",
    description: "Método de tanteo y óxido-reducción para balancear ecuaciones químicas.",
    area: Area.CIENCIAS_NATURALES,
    grade: "Grado 10, Grado 11",
    topic: "Química",
    tags: ["química", "estequiometría", "reacciones"],
    url: "https://www.youtube.com/watch?v=o5n-Ok8vdgE",
    thumbnail: "https://i.ytimg.com/vi/o5n-Ok8vdgE/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLAV7TyNJR3uOpS6p5HD7LCD396wHw"
  },

  // Ciencias Sociales
  {
    id: "soc-001",
    title: "Historia de Colombia: La Independencia",
    description: "Causas y consecuencias del proceso de independencia de Colombia en 1810.",
    area: Area.CIENCIAS_SOCIALES,
    grade: "Grado 5, Grado 9",
    topic: "Historia de Colombia",
    tags: ["independencia", "bolivar", "historia"],
    url: "https://www.youtube.com/watch?v=wjZCCcu2CUQ",
    thumbnail: "https://i.ytimg.com/vi/wjZCCcu2CUQ/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLAfH8kt1xiy6gSIEA62MxfI5Iu_EQ"
  },
  {
    id: "soc-002",
    title: "Los Sectores Económicos",
    description: "Primario, secundario y terciario. Ejemplos de cada sector en la economía actual.",
    area: Area.CIENCIAS_SOCIALES,
    grade: "Grado 4, Grado 5",
    topic: "Economía",
    tags: ["economía", "industria", "comercio"],
    url: "https://www.youtube.com/watch?v=dRjzjihvTpw",
    thumbnail: "https://i.ytimg.com/vi/dRjzjihvTpw/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLD8JTye5Gd66FSoHABJGp9gdgkOnw"
  },

  // Inglés
  {
    id: "ing-001",
    title: "Verb To Be for Kids",
    description: "Introducción amigable al verbo To Be con canciones y ejemplos animados.",
    area: Area.INGLES,
    grade: "Grado 1, Grado 2, Grado 3",
    topic: "Gramática Básica",
    tags: ["verbs", "basics", "grammar"],
    url: "https://www.youtube.com/watch?v=KRyK79yP0oA",
    thumbnail: "https://i.ytimg.com/an_webp/KRyK79yP0oA/mqdefault_6s.webp?du=3000&sqp=CMC8lckG&rs=AOn4CLBjKETba3CJUTA_64yBOeiJdU1HbQ"
  },
  {
    id: "ing-002",
    title: "Past Simple vs Present Perfect",
    description: "Cuándo usar cada tiempo verbal. Diferencias clave y palabras señal.",
    area: Area.INGLES,
    grade: "Grado 9, Grado 10",
    topic: "Gramática Avanzada",
    tags: ["tiempos verbales", "grammar", "avanzado"],
    url: "https://www.youtube.com/watch?v=PHPTlFi7-_0",
    thumbnail: "https://i.ytimg.com/vi/PHPTlFi7-_0/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLDiamzbADeZRIuhC16GEXz73KfCxw"
  },

  // Informática
  {
    id: "inf-001",
    title: "¿Qué es un Algoritmo?",
    description: "Concepto de algoritmo explicado con ejemplos de la vida cotidiana (recetas, instrucciones).",
    area: Area.INFORMATICA,
    grade: "Grado 6, Grado 7",
    topic: "Lógica Computacional",
    tags: ["programación", "lógica", "pasos"],
    url: "https://www.youtube.com/watch?v=5-s0POFAXVU",
    thumbnail: "https://i.ytimg.com/vi/5-s0POFAXVU/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLBOuHNeTPUU8qFt-xB_-PRA-X8I4w"
  },
  {
    id: "inf-002",
    title: "Introducción a Python",
    description: "Primeros pasos en Python: Variables, tipos de datos y print().",
    area: Area.INFORMATICA,
    grade: "Grado 9, Grado 10, Grado 11",
    topic: "Programación",
    tags: ["código", "python", "desarrollo"],
    url: "https://www.youtube.com/watch?v=-WbRIyVNbrU",
    thumbnail: "https://i.ytimg.com/vi/-WbRIyVNbrU/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLDxupn9yNbu8vgCvmg-KIlHZu20tg"
  }
];
