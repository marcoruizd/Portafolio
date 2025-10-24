// Projects data
const projectsData = {
    'economia-circular': {
        id: 'economia-circular',
        title: 'Proyecto de Economía Circular',
        subtitle: 'Solución innovadora para la valorización de residuos industriales',
        description: 'Solución innovadora para la valorización de residuos industriales',
        fullDescription: [
            'Este proyecto abordó el desafío de transformar residuos industriales en recursos valiosos a través de principios de economía circular. Trabajé en colaboración con empresas manufactureras para identificar flujos de residuos que podrían ser reintegrados en nuevos procesos productivos.',
            'El enfoque se centró en el desarrollo de un sistema integral que no solo reduce el impacto ambiental, sino que también genera valor económico para las empresas participantes. Se implementaron metodologías de análisis de ciclo de vida para evaluar el impacto real de las soluciones propuestas.',
            'El proyecto resultó en la creación de una red de colaboración entre diferentes industrias, donde los residuos de una se convierten en materias primas para otra, creando un ecosistema circular autosostenible.'
        ],
        category: 'Economía Circular',
        year: '2023',
        client: 'Consorcio Industrial Verde',
        role: 'Diseñador Líder de Sostenibilidad',
        technologies: ['Análisis de Ciclo de Vida', 'Design Thinking', 'Mapeo de Stakeholders', 'Prototipado Rápido', 'Investigación Etnográfica'],
        images: [
            'images/project-1-image-1.jpg',
            'images/project-1-image-2.jpg'
        ],
        challenges: [
            'Identificación de sinergias entre diferentes tipos de residuos industriales',
            'Coordinación entre múltiples stakeholders con objetivos diversos',
            'Validación de la viabilidad técnica y económica de las soluciones propuestas',
            'Desarrollo de métricas para medir el impacto real del sistema circular'
        ],
        solutions: [
            'Desarrollo de una plataforma digital para mapear flujos de residuos y oportunidades',
            'Creación de workshops colaborativos entre empresas para identificar sinergias',
            'Implementación de pilotos pequeños para validar conceptos antes del escalamiento',
            'Diseño de un sistema de métricas transparente basado en análisis de ciclo de vida'
        ],
        impact: [
            'Reducción del 45% en residuos enviados a vertederos en las empresas participantes',
            'Creación de 12 nuevos productos utilizando materiales recuperados',
            'Generación de ahorros económicos de €230,000 anuales para el consorcio',
            'Establecimiento de un modelo replicable para otras regiones industriales'
        ]
    },
    'empaques-sostenibles': {
        id: 'empaques-sostenibles',
        title: 'Diseño de Empaques Sostenibles',
        subtitle: 'Desarrollo de packaging biodegradable para productos alimentarios',
        description: 'Desarrollo de packaging biodegradable para productos alimentarios',
        fullDescription: [
            'Este proyecto se enfocó en revolucionar la industria del packaging alimentario mediante el desarrollo de materiales biodegradables que mantienen la funcionalidad y seguridad alimentaria. Trabajé con un equipo multidisciplinario de científicos de materiales, ingenieros y diseñadores.',
            'La investigación incluyó el estudio de biopolímeros naturales y su comportamiento en diferentes condiciones de almacenamiento. Se desarrollaron prototipos que fueron sometidos a rigurosas pruebas de durabilidad, biodegradabilidad y seguridad alimentaria.',
            'El resultado fue una línea completa de empaques que se descomponen completamente en condiciones de compostaje industrial en menos de 90 días, sin dejar residuos tóxicos y manteniendo todas las propiedades protectoras necesarias para los alimentos.'
        ],
        category: 'Diseño de Packaging',
        year: '2023',
        client: 'FoodTech Solutions',
        role: 'Diseñador de Producto Senior',
        technologies: ['Biomateriales', 'Testing de Materiales', 'Prototipado 3D', 'Análisis Sensorial', 'Diseño para Manufactura'],
        images: [
            'images/project-2-image-1.jpg',
            'images/project-2-image-2.jpg'
        ],
        challenges: [
            'Balancear biodegradabilidad con durabilidad y protección del producto',
            'Cumplir con regulaciones estrictas de seguridad alimentaria',
            'Mantener costos competitivos frente a packaging tradicional',
            'Desarrollar procesos de manufactura escalables para los nuevos materiales'
        ],
        solutions: [
            'Investigación exhaustiva en biopolímeros combinando múltiples materiales naturales',
            'Colaboración estrecha con laboratorios certificados para testing alimentario',
            'Optimización de procesos para reducir costos mediante economías de escala',
            'Desarrollo de partnerships con fabricantes especializados en biomateriales'
        ],
        impact: [
            'Lanzamiento exitoso de 8 líneas de productos con packaging biodegradable',
            'Reducción del 85% en residuos plásticos para los clientes adoptantes',
            'Reconocimiento con el Premio Nacional de Innovación Sostenible 2023',
            'Adopción del diseño por 15 empresas alimentarias en el primer año'
        ]
    },
    'innovacion-materiales': {
        id: 'innovacion-materiales',
        title: 'Innovación en Materiales',
        subtitle: 'Investigación y desarrollo de materiales alternativos sostenibles',
        description: 'Investigación y desarrollo de materiales alternativos sostenibles',
        fullDescription: [
            'Este proyecto de investigación exploró el desarrollo de materiales alternativos utilizando residuos agrícolas y subproductos industriales. El objetivo era crear materiales con propiedades similares a los plásticos convencionales pero con un perfil ambiental significativamente mejor.',
            'La investigación involucró experimentación con fibras naturales, lignina, y otros compuestos orgánicos. Se desarrollaron diferentes formulaciones y se testaron sus propiedades mecánicas, térmicas y de durabilidad bajo condiciones controladas.',
            'El proyecto resultó en el desarrollo de tres familias de materiales patentables que pueden reemplazar plásticos en aplicaciones específicas, manteniendo un costo competitivo y ofreciendo ventajas ambientales significativas.'
        ],
        category: 'Investigación y Desarrollo',
        year: '2024',
        client: 'Instituto de Materiales Avanzados',
        role: 'Investigador Principal de Diseño',
        technologies: ['Ciencia de Materiales', 'Espectrometría', 'Análisis Térmico', 'Microscopia', 'Modelado Molecular'],
        images: [
            'images/project-3-image-1.jpg',
            'images/project-3-image-2.jpg'
        ],
        challenges: [
            'Lograr propiedades mecánicas comparables a materiales sintéticos',
            'Asegurar consistencia y reproducibilidad en la producción',
            'Reducir costos de procesamiento para viabilidad comercial',
            'Validar la biodegradabilidad y toxicidad de los nuevos materiales'
        ],
        solutions: [
            'Desarrollo de procesos de caracterización rigurosos para cada formulación',
            'Implementación de control de calidad estadístico en la producción',
            'Optimización de procesos mediante diseño de experimentos sistemático',
            'Colaboración con laboratorios independientes para certificaciones ambientales'
        ],
        impact: [
            'Desarrollo de 3 materiales patentables con propiedades superiores',
            'Publicación de 5 papers en revistas científicas especializadas',
            'Interés comercial de 8 empresas para licenciamiento de tecnología',
            'Base para 2 proyectos de investigación adicionales financiados'
        ]
    }
};
