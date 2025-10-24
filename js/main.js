// Main JavaScript file

// Show project page
function showProject(projectId) {
    const project = projectsData[projectId];
    if (!project) return;
    
    const homePage = document.getElementById('home-page');
    const projectPage = document.getElementById('project-page');
    
    // Hide home page
    homePage.style.display = 'none';
    
    // Create project page HTML
    projectPage.innerHTML = `
        <!-- Navigation -->
        <nav id="main-nav">
            <div class="nav-container">
                <div class="nav-content">
                    <button onclick="backToHome()" class="back-btn">
                        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="19" y1="12" x2="5" y2="12"></line>
                            <polyline points="12 19 5 12 12 5"></polyline>
                        </svg>
                        <span>Marco Alonso</span>
                        <div class="btn-grain"></div>
                    </button>
                    <div class="nav-links hidden-mobile">
                        <button onclick="backToHome()" class="nav-link">Inicio</button>
                    </div>
                </div>
            </div>
        </nav>

        <!-- Hero Section -->
        <section class="project-hero">
            <div class="animated-grain-background"></div>
            
            <div class="project-hero-content">
                <span class="badge">${project.category}</span>
                <h1 class="project-hero-title">${project.title}</h1>
                <p class="project-hero-subtitle">${project.subtitle}</p>
            </div>
        </section>

        <!-- Project Info -->
        <section class="project-info-section">
            <div class="container">
                <div class="project-info-grid">
                    <div class="project-info-item">
                        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        <div>
                            <p class="project-info-label">Año</p>
                            <p class="project-info-value">${project.year}</p>
                        </div>
                    </div>
                    <div class="project-info-item">
                        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                            <circle cx="12" cy="7" r="4"></circle>
                        </svg>
                        <div>
                            <p class="project-info-label">Cliente</p>
                            <p class="project-info-value">${project.client}</p>
                        </div>
                    </div>
                    <div class="project-info-item">
                        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
                            <line x1="7" y1="7" x2="7.01" y2="7"></line>
                        </svg>
                        <div>
                            <p class="project-info-label">Rol</p>
                            <p class="project-info-value">${project.role}</p>
                        </div>
                    </div>
                </div>

                <div class="project-description">
                    <h2 class="section-title">Descripción del Proyecto</h2>
                    ${project.fullDescription.map(paragraph => `
                        <p class="project-paragraph">${paragraph}</p>
                    `).join('')}
                </div>
            </div>
        </section>

        <!-- Project Images -->
        <section class="project-images-section">
            <div class="container-large">
                <div class="project-images-grid">
                    ${project.images.map((image, index) => `
                        <div class="project-image-wrapper">
                            <div class="project-image-card">
                                <img src="${image}" alt="${project.title} - Imagen ${index + 1}" class="project-image">
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </section>

        <!-- Process Sections -->
        <section class="project-process-section">
            <div class="container">
                <div class="process-content">
                    <!-- Challenges -->
                    <div class="process-block">
                        <h2 class="section-title">Desafíos</h2>
                        <div class="process-list">
                            ${project.challenges.map(challenge => `
                                <div class="process-item">
                                    <div class="process-bullet process-bullet-pink"></div>
                                    <p>${challenge}</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <!-- Solutions -->
                    <div class="process-block">
                        <h2 class="section-title">Soluciones</h2>
                        <div class="process-list">
                            ${project.solutions.map(solution => `
                                <div class="process-item">
                                    <div class="process-bullet process-bullet-green"></div>
                                    <p>${solution}</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <!-- Impact -->
                    <div class="process-block">
                        <h2 class="section-title">Impacto</h2>
                        <div class="process-list">
                            ${project.impact.map(impact => `
                                <div class="process-item">
                                    <div class="process-bullet process-bullet-orange"></div>
                                    <p>${impact}</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Technologies -->
        <section class="project-tech-section">
            <div class="container">
                <h2 class="section-title">Tecnologías y Metodologías</h2>
                <div class="tech-tags">
                    ${project.technologies.map(tech => `
                        <span class="badge tech-badge">${tech}</span>
                    `).join('')}
                </div>
            </div>
        </section>

        <!-- Call to Action -->
        <section class="project-cta-section">
            <div class="container">
                <div class="cta-content">
                    <h2 class="cta-title">¿Interesado en colaborar?</h2>
                    <p class="cta-subtitle">
                        Estoy disponible para nuevos proyectos de diseño sostenible e innovación
                    </p>
                    <div class="cta-buttons">
                        <button class="btn btn-primary">
                            <span>Contactar</span>
                            <div class="btn-grain"></div>
                        </button>
                        <button class="btn btn-outline" onclick="backToHome()">
                            <span>Ver Más Proyectos</span>
                            <div class="btn-grain"></div>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    `;
    
    // Show project page
    projectPage.style.display = 'block';
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Add styles for project page
    addProjectPageStyles();
}

// Back to home function
function backToHome() {
    const homePage = document.getElementById('home-page');
    const projectPage = document.getElementById('project-page');
    
    // Hide project page
    projectPage.style.display = 'none';
    projectPage.innerHTML = '';
    
    // Show home page
    homePage.style.display = 'block';
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Add project page specific styles
function addProjectPageStyles() {
    if (document.getElementById('project-page-styles')) return;
    
    const style = document.createElement('style');
    style.id = 'project-page-styles';
    style.textContent = `
        .back-btn {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.5rem 1rem;
            background: transparent;
            border: none;
            border-radius: 0.5rem;
            color: var(--color-gray-600);
            cursor: pointer;
            position: relative;
            overflow: hidden;
            transition: all 0.3s ease;
        }
        
        .back-btn:hover {
            background: linear-gradient(135deg, rgba(255, 183, 77, 0.15) 0%, rgba(255, 138, 101, 0.15) 100%);
            backdrop-filter: blur(10px);
            color: var(--color-gray-900);
            transform: scale(1.05);
        }
        
        .back-btn .icon {
            width: 1rem;
            height: 1rem;
        }
        
        .project-hero {
            position: relative;
            min-height: 60vh;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            padding-top: 80px;
        }
        
        .project-hero-content {
            position: relative;
            z-index: 10;
            text-align: center;
            max-width: 56rem;
            margin: 0 auto;
            padding: 0 1.5rem;
        }
        
        .project-hero-title {
            font-size: 2.25rem;
            font-weight: 500;
            color: var(--color-gray-900);
            margin: 1rem 0;
        }
        
        .project-hero-subtitle {
            font-size: 1.25rem;
            color: var(--color-gray-600);
            max-width: 32rem;
            margin: 0 auto;
            line-height: 1.75;
        }
        
        .project-info-section {
            padding: 3rem 0;
            background-color: var(--color-white);
        }
        
        .project-info-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 2rem;
            margin-bottom: 3rem;
        }
        
        .project-info-item {
            display: flex;
            align-items: center;
            gap: 0.75rem;
        }
        
        .project-info-item .icon {
            width: 1.25rem;
            height: 1.25rem;
            color: var(--color-gray-400);
        }
        
        .project-info-label {
            font-size: 0.875rem;
            color: var(--color-gray-500);
        }
        
        .project-info-value {
            font-weight: 500;
            color: var(--color-gray-900);
        }
        
        .project-description {
            max-width: none;
        }
        
        .project-paragraph {
            color: var(--color-gray-600);
            line-height: 1.75;
            margin-bottom: 1rem;
        }
        
        .project-images-section {
            padding: 3rem 0;
            background: linear-gradient(to bottom right, rgba(249, 250, 251, 1) 0%, rgba(239, 246, 255, 1) 100%);
        }
        
        .project-images-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 2rem;
        }
        
        .project-image-wrapper {
            position: relative;
        }
        
        .project-image-card {
            overflow: hidden;
            border-radius: 1rem;
            background-color: var(--color-white);
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
            transition: transform 0.5s ease;
        }
        
        .project-image-wrapper:hover .project-image-card {
            transform: scale(1.05);
        }
        
        .project-image {
            width: 100%;
            height: 16rem;
            object-fit: cover;
        }
        
        .project-process-section {
            padding: 4rem 0;
            background-color: var(--color-white);
        }
        
        .process-content {
            display: flex;
            flex-direction: column;
            gap: 4rem;
        }
        
        .process-block .section-title {
            margin-bottom: 2rem;
        }
        
        .process-list {
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }
        
        .process-item {
            display: flex;
            align-items: flex-start;
            gap: 1rem;
        }
        
        .process-bullet {
            width: 0.5rem;
            height: 0.5rem;
            border-radius: 50%;
            margin-top: 0.75rem;
            flex-shrink: 0;
        }
        
        .process-bullet-pink {
            background: linear-gradient(to right, rgba(236, 72, 153, 1) 0%, rgba(59, 130, 246, 1) 100%);
        }
        
        .process-bullet-green {
            background: linear-gradient(to right, rgba(34, 197, 94, 1) 0%, rgba(59, 130, 246, 1) 100%);
        }
        
        .process-bullet-orange {
            background: linear-gradient(to right, rgba(251, 146, 60, 1) 0%, rgba(250, 204, 21, 1) 100%);
        }
        
        .process-item p {
            color: var(--color-gray-600);
            line-height: 1.75;
        }
        
        .project-tech-section {
            padding: 3rem 0;
            background-color: rgba(249, 250, 251, 1);
        }
        
        .tech-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 0.75rem;
        }
        
        .tech-badge {
            padding: 0.5rem 1rem;
            font-size: 0.875rem;
        }
        
        .project-cta-section {
            padding: 4rem 0;
            background-color: var(--color-white);
        }
        
        .cta-content {
            text-align: center;
        }
        
        .cta-title {
            font-size: 1.875rem;
            font-weight: 500;
            color: var(--color-gray-900);
            margin-bottom: 1rem;
        }
        
        .cta-subtitle {
            font-size: 1.25rem;
            color: var(--color-gray-600);
            max-width: 32rem;
            margin: 0 auto 2rem;
        }
        
        .cta-buttons {
            display: flex;
            flex-direction: column;
            gap: 1rem;
            justify-content: center;
        }
        
        @media (min-width: 768px) {
            .project-hero-title {
                font-size: 3.75rem;
            }
            
            .project-hero-subtitle {
                font-size: 1.5rem;
            }
            
            .project-info-grid {
                grid-template-columns: repeat(3, 1fr);
            }
            
            .project-images-grid {
                grid-template-columns: repeat(2, 1fr);
            }
            
            .project-image {
                height: 20rem;
            }
            
            .cta-buttons {
                flex-direction: row;
            }
        }
    `;
    document.head.appendChild(style);
}
