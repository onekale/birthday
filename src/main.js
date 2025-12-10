import './style.css'
import * as THREE from 'three'
import { createBirthdayCard } from './components/birthdayCard.js'

// Initialize the 3D background and birthday card
document.addEventListener('DOMContentLoaded', () => {
  // Create 3D background
  init3DBackground()
  
  // Create the birthday card
  createBirthdayCard()
  
  // Setup celebration effects
  setupCelebrationEffects()
})

// Sophisticated 3D Background with Three.js - Gold & White
function init3DBackground() {
  const canvas = document.getElementById('bg-canvas')
  
  // Scene
  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0xf8f9fa)
  
  // Camera
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
  camera.position.z = 5
  
  // Renderer
  const renderer = new THREE.WebGLRenderer({ 
    canvas, 
    alpha: true, 
    antialias: true,
    powerPreference: "high-performance"
  })
  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  
  // Create floating 3D geometric shapes with golden aesthetic
  const createGeometricShape = () => {
    const shapes = [
      { geo: new THREE.IcosahedronGeometry(0.6, 0), color: 0xFFD700 },
      { geo: new THREE.OctahedronGeometry(0.5, 0), color: 0xFFC107 },
      { geo: new THREE.TetrahedronGeometry(0.7, 0), color: 0xD4AF37 },
      { geo: new THREE.TorusGeometry(0.4, 0.15, 16, 100), color: 0xB8860B },
      { geo: new THREE.BoxGeometry(0.8, 0.8, 0.8), color: 0xFFD700 }
    ]
    
    const randomShape = shapes[Math.floor(Math.random() * shapes.length)]
    const material = new THREE.MeshPhysicalMaterial({
      color: randomShape.color,
      metalness: 0.7,
      roughness: 0.2,
      transparent: true,
      opacity: 0.6,
      clearcoat: 0.8,
      clearcoatRoughness: 0.1,
      side: THREE.DoubleSide
    })
    
    const shape = new THREE.Mesh(randomShape.geo, material)
    
    // Wireframe
    const wireframeGeo = new THREE.WireframeGeometry(randomShape.geo)
    const wireframeMat = new THREE.LineBasicMaterial({ 
      color: 0xD4AF37, 
      linewidth: 1,
      transparent: true,
      opacity: 0.3
    })
    const wireframe = new THREE.LineSegments(wireframeGeo, wireframeMat)
    shape.add(wireframe)
    
    // Random position
    shape.position.x = (Math.random() - 0.5) * 15
    shape.position.y = (Math.random() - 0.5) * 10
    shape.position.z = (Math.random() - 0.5) * 10
    
    // Random rotation speed
    shape.rotationSpeed = {
      x: Math.random() * 0.01,
      y: Math.random() * 0.01,
      z: Math.random() * 0.01
    }
    
    // Random floating movement
    shape.floatOffset = Math.random() * Math.PI * 2
    shape.floatSpeed = Math.random() * 0.5 + 0.3
    shape.floatAmplitude = Math.random() * 0.5 + 0.2
    
    return shape
  }
  
  // Create 12 floating shapes
  const shapes = []
  for (let i = 0; i < 12; i++) {
    const shape = createGeometricShape()
    scene.add(shape)
    shapes.push(shape)
  }
  
  // Add lights for golden look
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
  scene.add(ambientLight)
  
  const directionalLight = new THREE.DirectionalLight(0xFFD700, 0.8)
  directionalLight.position.set(5, 5, 5)
  directionalLight.castShadow = true
  scene.add(directionalLight)
  
  const goldenLight = new THREE.PointLight(0xFFC107, 0.6, 15)
  goldenLight.position.set(-5, 3, 5)
  scene.add(goldenLight)
  
  const warmLight = new THREE.PointLight(0xD4AF37, 0.5, 15)
  warmLight.position.set(5, -3, 5)
  scene.add(warmLight)
  
  // Add subtle white fog
  scene.fog = new THREE.Fog(0xf8f9fa, 15, 30)
  
  // Animation loop
  const clock = new THREE.Clock()
  
  function animate() {
    requestAnimationFrame(animate)
    
    const elapsedTime = clock.getElapsedTime()
    
    // Animate shapes
    shapes.forEach((shape, i) => {
      shape.rotation.x += shape.rotationSpeed.x
      shape.rotation.y += shape.rotationSpeed.y
      shape.rotation.z += shape.rotationSpeed.z
      
      // Floating animation
      shape.position.y += Math.sin(elapsedTime * shape.floatSpeed + shape.floatOffset) * 0.01
      shape.position.x += Math.cos(elapsedTime * shape.floatSpeed * 0.7 + shape.floatOffset) * 0.008
      
      // Gentle oscillation and glow
      const scale = 1 + Math.sin(elapsedTime * 0.5 + i) * 0.05
      shape.scale.set(scale, scale, scale)
      
      // Pulsing opacity
      shape.material.opacity = 0.5 + Math.sin(elapsedTime * 0.8 + i) * 0.1
    })
    
    // Rotate camera slowly
    camera.position.x = Math.sin(elapsedTime * 0.08) * 3
    camera.position.z = 5 + Math.cos(elapsedTime * 0.08) * 1
    camera.lookAt(0, 0, 0)
    
    renderer.render(scene, camera)
  }
  
  animate()
  
  // Handle window resize
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight
    camera.updateProjectionMatrix()
    renderer.setSize(window.innerWidth, window.innerHeight)
  })
}

// GOLDEN Celebration effects
function setupCelebrationEffects() {
  const celebrationContainer = document.createElement('div')
  celebrationContainer.id = 'celebration-container'
  celebrationContainer.style.position = 'fixed'
  celebrationContainer.style.top = '0'
  celebrationContainer.style.left = '0'
  celebrationContainer.style.width = '100%'
  celebrationContainer.style.height = '100%'
  celebrationContainer.style.pointerEvents = 'none'
  celebrationContainer.style.zIndex = '1000'
  document.body.appendChild(celebrationContainer)
  
  // Create golden celebration particles
  window.createCelebration = (type = 'confetti') => {
    // Golden color variations
    const goldenColors = ['#FFD700', '#FFC107', '#D4AF37', '#B8860B', '#FFDF00', '#FDB813']
    
    // Remove existing particles first
    const existingParticles = document.querySelectorAll('.celebration-particle')
    existingParticles.forEach(p => p.remove())
    
    // Create new particles based on type
    const particleCount = type === 'confetti' ? 250 : 180
    
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div')
      particle.classList.add('celebration-particle')
      
      if (type === 'confetti') {
        // Golden confetti style
        particle.style.width = Math.random() * 12 + 8 + 'px'
        particle.style.height = Math.random() * 8 + 4 + 'px'
        particle.style.borderRadius = Math.random() > 0.5 ? '3px' : '50%'
        particle.style.backgroundColor = goldenColors[Math.floor(Math.random() * goldenColors.length)]
        particle.style.boxShadow = `0 0 15px ${goldenColors[Math.floor(Math.random() * goldenColors.length)]}`
        
        // Random shape
        if (Math.random() > 0.7) {
          particle.style.borderRadius = '0'
          particle.style.transform = `rotate(${Math.random() * 90}deg)`
        }
      } else {
  // Sparkle style
  particle.style.width = Math.random() * 15 + 10 + 'px';
  particle.style.height = particle.style.width;
  particle.style.borderRadius = '50%';
  particle.style.backgroundColor =
    goldenColors[Math.floor(Math.random() * goldenColors.length)];

  const color1 = goldenColors[Math.floor(Math.random() * goldenColors.length)];
  const color2 = goldenColors[Math.floor(Math.random() * goldenColors.length)];

  particle.style.boxShadow = `0 0 20px ${color1}, 0 0 40px ${color2}`;
}

      
      celebrationContainer.appendChild(particle)
      
      // Animate particle with golden trail
      const startX = Math.random() * 100
      const endX = startX + (Math.random() - 0.5) * 80
      const rotation = Math.random() * 720
      const delay = Math.random() * 500
      
      const animation = particle.animate([
        { 
          transform: `translate(${startX}vw, -30px) rotate(0deg) scale(0.5)`,
          opacity: 0
        },
        { 
          transform: `translate(${startX}vw, 20vh) rotate(${rotation * 0.3}deg) scale(1)`,
          opacity: 1
        },
        { 
          transform: `translate(${endX}vw, 120vh) rotate(${rotation}deg) scale(0.5)`,
          opacity: 0
        }
      ], {
        duration: Math.random() * 3000 + 2500,
        delay: delay,
        easing: 'cubic-bezier(0.215, 0.610, 0.355, 1)'
      })
      
      // Remove particle after animation
      animation.onfinish = () => {
        particle.remove()
      }
    }
    
    // Add golden burst effect in the center
    if (type === 'lightBurst') {
      createGoldenBurst()
    }
  }
  
  // Create golden burst effect
  function createGoldenBurst() {
    const burstContainer = document.createElement('div')
    burstContainer.style.position = 'fixed'
    burstContainer.style.top = '50%'
    burstContainer.style.left = '50%'
    burstContainer.style.transform = 'translate(-50%, -50%)'
    burstContainer.style.width = '1px'
    burstContainer.style.height = '1px'
    burstContainer.style.zIndex = '1001'
    burstContainer.style.pointerEvents = 'none'
    document.body.appendChild(burstContainer)
    
    // Create golden burst rings
    for (let i = 0; i < 6; i++) {
      const ring = document.createElement('div')
      ring.style.position = 'absolute'
      ring.style.top = '50%'
      ring.style.left = '50%'
      ring.style.transform = 'translate(-50%, -50%)'
      ring.style.width = '0px'
      ring.style.height = '0px'
      ring.style.borderRadius = '50%'
      ring.style.border = `3px solid rgba(255, 215, 0, ${0.9 - i * 0.15})`
      ring.style.boxShadow = `0 0 30px rgba(255, 215, 0, 0.9), 0 0 60px rgba(255, 193, 7, 0.5)`
      burstContainer.appendChild(ring)
      
      // Animate ring
      ring.animate([
        { 
          width: '0px',
          height: '0px',
          opacity: 1
        },
        { 
          width: `${350 + i * 80}px`,
          height: `${350 + i * 80}px`,
          opacity: 0
        }
      ], {
        duration: 1800,
        delay: i * 150,
        easing: 'cubic-bezier(0.215, 0.610, 0.355, 1)'
      })
      
      // Remove after animation
      setTimeout(() => {
        ring.remove()
      }, 1800 + i * 150 + 100)
    }
    
    // Create golden sparkles
    for (let i = 0; i < 30; i++) {
      const sparkle = document.createElement('div')
      sparkle.style.position = 'absolute'
      sparkle.style.top = '50%'
      sparkle.style.left = '50%'
      sparkle.style.width = '10px'
      sparkle.style.height = '10px'
      sparkle.style.borderRadius = '50%'
      sparkle.style.backgroundColor = '#FFD700'
      sparkle.style.boxShadow = '0 0 15px #FFD700'
      burstContainer.appendChild(sparkle)
      
      const angle = (i / 30) * Math.PI * 2
      const distance = 200 + Math.random() * 100
      
      sparkle.animate([
        { 
          transform: 'translate(-50%, -50%) scale(0)',
          opacity: 1
        },
        { 
          transform: `translate(${Math.cos(angle) * distance - 50}px, ${Math.sin(angle) * distance - 50}px) scale(1)`,
          opacity: 0
        }
      ], {
        duration: 1200,
        delay: Math.random() * 300,
        easing: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)'
      })
      
      setTimeout(() => {
        sparkle.remove()
      }, 1500)
    }
    
    // Remove container after animations
    setTimeout(() => {
      burstContainer.remove()
    }, 3000)
  }
  
  // Create golden suspense countdown
  window.createSuspenseCountdown = (callback) => {
    const overlay = document.getElementById('suspense-overlay')
    overlay.innerHTML = `
      <div class="suspense-text">ለመመልከት !</div>
      <div class="countdown">
        <div class="countdown-number" id="countdown-3">፩</div>
        <div class="countdown-number" id="countdown-2">፪</div>
        <div class="countdown-number" id="countdown-1">፫</div>
      </div>
      <div class="loading-bar">
        <div class="loading-progress" id="loading-progress"></div>
      </div>
    `
    
    overlay.classList.add('active')
    
    // Create golden sparkles on overlay
    for (let i = 0; i < 20; i++) {
      const sparkle = document.createElement('div')
      sparkle.className = 'sparkle'
      sparkle.style.left = `${Math.random() * 100}%`
      sparkle.style.top = `${Math.random() * 100}%`
      sparkle.style.animationDelay = `${Math.random() * 2}s`
      overlay.appendChild(sparkle)
    }
    
    // Animate countdown
    const countdown3 = document.getElementById('countdown-3')
    const countdown2 = document.getElementById('countdown-2')
    const countdown1 = document.getElementById('countdown-1')
    const loadingProgress = document.getElementById('loading-progress')
    
    // Simulate loading progress
    let progress = 0
    const progressInterval = setInterval(() => {
      progress += Math.random() * 12
      if (progress > 100) progress = 100
      loadingProgress.style.width = `${progress}%`
    }, 100)
    
    // Countdown sequence with golden effects
    setTimeout(() => {
      countdown3.style.animation = 'none'
      countdown3.style.opacity = '0.5'
      countdown3.style.transform = 'scale(0.9)'
      countdown3.style.borderColor = '#B8860B'
      
      // Create mini burst on countdown
      createMiniBurst(countdown3)
      
      setTimeout(() => {
        countdown2.style.animation = 'none'
        countdown2.style.opacity = '0.5'
        countdown2.style.transform = 'scale(0.9)'
        countdown2.style.borderColor = '#B8860B'
        
        createMiniBurst(countdown2)
        
        setTimeout(() => {
          countdown1.style.animation = 'none'
          countdown1.style.opacity = '0.5'
          countdown1.style.transform = 'scale(0.9)'
          countdown1.style.borderColor = '#B8860B'
          
          createMiniBurst(countdown1)
          
          // Complete loading
          clearInterval(progressInterval)
          loadingProgress.style.width = '100%'
          
          // Wait a moment then execute callback
          setTimeout(() => {
            overlay.classList.remove('active')
            setTimeout(() => {
              overlay.innerHTML = ''
              if (callback) callback()
            }, 500)
          }, 500)
        }, 1000)
      }, 1000)
    }, 1000)
  }
  
  // Create mini burst effect for countdown numbers
  function createMiniBurst(element) {
    const rect = element.getBoundingClientRect()
    const burst = document.createElement('div')
    burst.style.position = 'fixed'
    burst.style.left = `${rect.left + rect.width / 2}px`
    burst.style.top = `${rect.top + rect.height / 2}px`
    burst.style.transform = 'translate(-50%, -50%)'
    burst.style.width = '0px'
    burst.style.height = '0px'
    burst.style.borderRadius = '50%'
    burst.style.border = '2px solid #FFD700'
    burst.style.boxShadow = '0 0 20px #FFD700'
    burst.style.zIndex = '1002'
    burst.style.pointerEvents = 'none'
    document.body.appendChild(burst)
    
    burst.animate([
      { 
        width: '0px',
        height: '0px',
        opacity: 1
      },
      { 
        width: '100px',
        height: '100px',
        opacity: 0
      }
    ], {
      duration: 600,
      easing: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)'
    })
    
    setTimeout(() => {
      burst.remove()
    }, 600)
  }
}