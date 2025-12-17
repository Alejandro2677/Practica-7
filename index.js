
        // P5.js Sketch - Particle System with Mouse Interaction
        // Inspirado en conceptos de OpenProcessing.org
        // Modificaciones: Sistema de partículas mejorado, interacción con ratón más dinámica, 
        // efectos de color basados en velocidad y gradientes personalizados

        let particles = [];
        const numParticles = 150;

        function setup() {
            let canvas = createCanvas(windowWidth, windowHeight);
            canvas.parent('p5-canvas-container');
            
            for (let i = 0; i < numParticles; i++) {
                particles.push(new Particle());
            }
        }

        function draw() {
            background(10, 10, 30, 25);
            
            for (let particle of particles) {
                particle.update();
                particle.show();
                particle.attract(mouseX, mouseY);
            }
            
            // Conexiones entre partículas cercanas
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    let d = dist(particles[i].pos.x, particles[i].pos.y, 
                               particles[j].pos.x, particles[j].pos.y);
                    if (d < 120) {
                        stroke(102, 126, 234, map(d, 0, 120, 100, 0));
                        strokeWeight(map(d, 0, 120, 2, 0.5));
                        line(particles[i].pos.x, particles[i].pos.y,
                             particles[j].pos.x, particles[j].pos.y);
                    }
                }
            }
        }

        class Particle {
            constructor() {
                this.pos = createVector(random(width), random(height));
                this.vel = createVector(random(-1, 1), random(-1, 1));
                this.acc = createVector(0, 0);
                this.maxSpeed = 3;
                this.maxForce = 0.2;
                this.r = random(3, 8);
            }
            
            attract(x, y) {
                let mouse = createVector(x, y);
                let dir = p5.Vector.sub(mouse, this.pos);
                let d = dir.mag();
                
                if (d < 200) {
                    dir.normalize();
                    dir.mult(map(d, 0, 200, 0.5, 0));
                    this.acc.add(dir);
                }
            }
            
            update() {
                this.vel.add(this.acc);
                this.vel.limit(this.maxSpeed);
                this.pos.add(this.vel);
                this.acc.mult(0);
                
                // Bordes con efecto wrap
                if (this.pos.x < 0) this.pos.x = width;
                if (this.pos.x > width) this.pos.x = 0;
                if (this.pos.y < 0) this.pos.y = height;
                if (this.pos.y > height) this.pos.y = 0;
            }
            
            show() {
                let speed = this.vel.mag();
                let col = map(speed, 0, this.maxSpeed, 150, 255);
                
                noStroke();
                fill(102, 126, 234, col);
                ellipse(this.pos.x, this.pos.y, this.r * 2);
                
                // Glow effect
                fill(118, 75, 162, col * 0.3);
                ellipse(this.pos.x, this.pos.y, this.r * 3);
            }
        }

        function windowResized() {
            resizeCanvas(windowWidth, windowHeight);
        }

        // Form submission handler
        document.getElementById('contact-form').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('¡Gracias por tu mensaje! Te contactaremos pronto.');
            this.reset();
        });

        // Smooth scroll
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
