export function createBirthdayCard() {
  const app = document.getElementById('app')
  
  // Create the birthday card HTML structure
  const cardHTML = `
    <div class="container">
      <div class="birthday-card">
        <div class="card-3d-container" id="cardContainer">
          <div class="card-3d" id="card3d">
            <!-- Front of the card -->
            <div class="card-front">
              <div class="golden-border"></div>
              <div class="geometric-elements">
                <div class="geometric-element element-1"></div>
                <div class="geometric-element element-2"></div>
                <div class="geometric-element element-3"></div>
                <div class="geometric-element element-4"></div>
                <div class="geometric-element element-5"></div>
              </div>
              

              
              <h1 class="glow">መልካም ልደት</h1>
              <h3>አለቃ ደስታዎ ደስታችን ነው እንኳን ተወለዱልን</h3>
              
              <div class="birthday-message">
                <p>የአገልግሎት ዘመንህን እና እድሜህን እግዚአብሔር አምላክ ይባርክልህ! በቀሪው ዘመንህ ቤተክርስቲያንን፣ ሃገርህን ምትጠቅም ሰው ያድርግህ!</p>
              </div>
              
              <div class="design-quote">
                <p>"ከሰማይ በታችም ለሆነ ነገር ሁሉ ጊዜ አለው። ለመወለድ ጊዜ አለው፥ " – መክብብ 3፥1</p>
              </div>
            </div>
            
            <!-- Inside of the card -->
            <div class="card-inside">
              <div class="golden-border"></div>
              <div class="geometric-elements">
                <div class="geometric-element element-1"></div>
                <div class="geometric-element element-2"></div>
                <div class="geometric-element element-3"></div>
              </div>
              
              <h3>To The Visionary,</h3>
              
              <p>Your ability to transform abstract concepts into tangible beauty is truly remarkable. Each design tells a story, each pixel holds intention.</p>
              
              <p class="highlight">May your creative journey be filled with breakthroughs, your palettes always harmonious, and your designs forever impactful.</p>
              
              <p>On this special day, may you be inspired as much as you inspire others. Here's to another year of creating, innovating, and designing a more beautiful world.</p>
              
              <div class="signature">
                <p>With admiration and respect,</p>
                <p><strong>Those Who See Your Vision</strong></p>
              </div>
              
              <div class="social-icons">
                <div class="social-icon" title="Portfolio">
                  <i class="fas fa-briefcase"></i>
                </div>
                <div class="social-icon" title="Dribbble">
                  <i class="fab fa-dribbble"></i>
                </div>
                <div class="social-icon" title="Behance">
                  <i class="fab fa-behance"></i>
                </div>
                <div class="social-icon" title="Instagram">
                  <i class="fab fa-instagram"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <button class="open-card-btn pulse" id="openCardBtn">
          <span>የአለቃችንን ውበት ይምመልከቱ</span>
          <i class="fas fa-gift"></i>
        </button>
        
        <div class="instructions">

        
          <p><i class="fas fa-star"></i> ከቅድስት አርሴማ ሚዲያ ክፍል</p>

        </div>
      </div>
    </div>
  `
  
  app.innerHTML = cardHTML
  
  // Add interactivity
  const card3d = document.getElementById('card3d')
  const openCardBtn = document.getElementById('openCardBtn')
  const cardContainer = document.getElementById('cardContainer')
  const photoFrame = document.getElementById('photoFrame')
  const designerPhoto = document.getElementById('designerPhoto')
  
  let isCardOpen = false
  let mouseX = 0
  let mouseY = 0
  
  // Update mouse position
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX
    mouseY = e.clientY
  })
  
  // Add suspense and celebration on button click
  openCardBtn.addEventListener('click', () => {
    if (!isCardOpen) {
      // Start golden suspense countdown
      if (window.createSuspenseCountdown) {
        window.createSuspenseCountdown(() => {
          // After countdown, open the card with golden celebration
          openCardWithGoldenCelebration()
        })
      } else {
        // Fallback if suspense function not available
        openCardWithGoldenCelebration()
      }
    } else {
      // Close the card
      closeCard()
    }
  })
  
 function openCardWithGoldenCelebration() {
  isCardOpen = true
  card3d.parentElement.parentElement.classList.add('card-open')
  openCardBtn.innerHTML = '<span>Close Celebration</span> <i class="fas fa-times"></i>'
  
  // Create golden celebration effects
  if (window.createCelebration) {
    // First golden confetti
    window.createCelebration('confetti')
    
    // After a delay, golden burst
    setTimeout(() => {
      window.createCelebration('lightBurst')

      // Create backdrop for floating image
      const backdrop = document.createElement('div')
      backdrop.style.position = 'fixed'
      backdrop.style.top = '0'
      backdrop.style.left = '0'
      backdrop.style.width = '100%'
      backdrop.style.height = '100%'
      backdrop.style.background = 'rgba(255, 255, 255, 0.1)' // glassy effect
      backdrop.style.backdropFilter = 'blur(8px)'
      backdrop.style.webkitBackdropFilter = 'blur(8px)'
      backdrop.style.zIndex = '2000'
      backdrop.style.display = 'flex'
      backdrop.style.alignItems = 'center'
      backdrop.style.justifyContent = 'center'
      backdrop.style.pointerEvents = 'none'
      backdrop.style.opacity = '0'
      backdrop.style.transition = 'opacity 0.3s ease'
      document.body.appendChild(backdrop)
      
      // Floating image
      const floatingImage = document.createElement('img')
      floatingImage.src = '/designer-photo.jpg' // your public folder path
      floatingImage.style.width = '250px'
      floatingImage.style.height = 'auto'
      floatingImage.style.borderRadius = '16px'
      floatingImage.style.boxShadow = '0 20px 50px rgba(0,0,0,0.3), 0 0 20px rgba(255,215,0,0.5)'
      floatingImage.style.transform = 'scale(0.8)'
      floatingImage.style.transition = 'transform 0.3s ease, opacity 0.3s ease'
      floatingImage.style.opacity = '0'
      backdrop.appendChild(floatingImage)
      
      // Fade in backdrop and image
      setTimeout(() => {
        backdrop.style.opacity = '1'
        floatingImage.style.opacity = '1'
        floatingImage.style.transform = 'scale(1)'
      }, 50)

      // Remove backdrop and image after 3 seconds
      setTimeout(() => {
        floatingImage.style.opacity = '0'
        floatingImage.style.transform = 'scale(0.8)'
        backdrop.style.opacity = '0'
        setTimeout(() => {
          backdrop.remove()
        }, 300)
      }, 3000) // same duration as sparkle
    }, 800)
    
    // More golden confetti after another delay
    setTimeout(() => {
      window.createCelebration('confetti')
    }, 1500)
    
    // Final burst
    setTimeout(() => {
      window.createCelebration('lightBurst')
    }, 2500)
  }
  
  // Animate photo frame with golden effect
  photoFrame.style.transform = 'scale(1.1)'
  photoFrame.style.borderColor = '#FFC107'
  photoFrame.style.boxShadow = '0 25px 50px rgba(255, 193, 7, 0.4)'
  
  // Add golden glow to photo
  if (designerPhoto && designerPhoto.style.display !== 'none') {
    designerPhoto.style.filter = 'sepia(0.3) brightness(1.05)'
  }
  
  setTimeout(() => {
    photoFrame.style.transform = 'scale(1.05)'
  }, 300)
  
  // Add subtle continuous golden animation to card
  cardContainer.style.animation = 'glow 3s infinite'
  
  // Add golden sparkles around the card
  addGoldenSparkles()
}


//   function openCardWithGoldenCelebration() {
//     isCardOpen = true
//     card3d.parentElement.parentElement.classList.add('card-open')
//     openCardBtn.innerHTML = '<span>Close Celebration</span> <i class="fas fa-times"></i>'
    
//     // Create golden celebration effects
//     if (window.createCelebration) {
//       // First golden confetti
//       window.createCelebration('confetti')
      
//       // After a delay, golden burst
//       setTimeout(() => {
//         window.createCelebration('lightBurst')
//       }, 800)
      
//       // More golden confetti after another delay
//       setTimeout(() => {
//         window.createCelebration('confetti')
//       }, 1500)
      
//       // Final burst
//       setTimeout(() => {
//         window.createCelebration('lightBurst')
//       }, 2500)
//     }
    
//     // Animate photo frame with golden effect
//     photoFrame.style.transform = 'scale(1.1)'
//     photoFrame.style.borderColor = '#FFC107'
//     photoFrame.style.boxShadow = '0 25px 50px rgba(255, 193, 7, 0.4)'
    
//     // Add golden glow to photo
//     if (designerPhoto && designerPhoto.style.display !== 'none') {
//       designerPhoto.style.filter = 'sepia(0.3) brightness(1.05)'
//     }
    
//     setTimeout(() => {
//       photoFrame.style.transform = 'scale(1.05)'
//     }, 300)
    
//     // Add subtle continuous golden animation to card
//     cardContainer.style.animation = 'glow 3s infinite'
    
//     // Add golden sparkles around the card
//     addGoldenSparkles()
    
//   }
  
  function closeCard() {
    isCardOpen = false
    card3d.parentElement.parentElement.classList.remove('card-open')
    openCardBtn.innerHTML = '<span>Unfold The Celebration</span> <i class="fas fa-gift"></i>'
    
    // Reset photo frame
    photoFrame.style.transform = 'scale(1)'
    photoFrame.style.borderColor = '#FFD700'
    photoFrame.style.boxShadow = '0 15px 35px rgba(255, 215, 0, 0.2)'
    
    // Remove photo filter
    if (designerPhoto && designerPhoto.style.display !== 'none') {
      designerPhoto.style.filter = 'none'
    }
    
    // Remove glow animation
    cardContainer.style.animation = 'none'
    
    // Remove sparkles
    removeGoldenSparkles()
  }
  
  // Add golden sparkles around card
  function addGoldenSparkles() {
    const cardRect = cardContainer.getBoundingClientRect()
    
    for (let i = 0; i < 15; i++) {
      const sparkle = document.createElement('div')
      sparkle.className = 'sparkle'
      sparkle.style.position = 'absolute'
      
      // Position sparkles around the card
      const side = Math.floor(Math.random() * 4)
      let left, top
      
      switch(side) {
        case 0: // top
          left = Math.random() * cardRect.width
          top = -10
          break
        case 1: // right
          left = cardRect.width + 10
          top = Math.random() * cardRect.height
          break
        case 2: // bottom
          left = Math.random() * cardRect.width
          top = cardRect.height + 10
          break
        case 3: // left
          left = -10
          top = Math.random() * cardRect.height
          break
      }
      
      sparkle.style.left = `${left}px`
      sparkle.style.top = `${top}px`
      sparkle.style.width = `${Math.random() * 8 + 4}px`
      sparkle.style.height = sparkle.style.width
      sparkle.style.animationDelay = `${Math.random() * 2}s`
      
      cardContainer.appendChild(sparkle)
    }
  }
  
  function removeGoldenSparkles() {
    const sparkles = document.querySelectorAll('.sparkle')
    sparkles.forEach(sparkle => {
      if (sparkle.parentElement === cardContainer) {
        sparkle.remove()
      }
    })
  }
  
  // 3D effect on mouse move for open card
  cardContainer.addEventListener('mousemove', (e) => {
    if (!isCardOpen) return
    
    const { left, top, width, height } = cardContainer.getBoundingClientRect()
    const x = (e.clientX - left) / width - 0.5
    const y = (e.clientY - top) / height - 0.5
    
    // Apply 3D transformation
    card3d.style.transform = `rotateY(${180 + x * 25}deg) rotateX(${y * -20}deg) scale(1.02)`
    
    // Move geometric elements slightly for parallax effect
    const elements = document.querySelectorAll('.geometric-element')
    elements.forEach((el, index) => {
      const speed = 0.5 + index * 0.1
      el.style.transform = `translate(${x * speed * 10}px, ${y * speed * 10}px) rotate(${x * speed * 5}deg)`
    })
    
    // Move golden border
    const goldenBorder = document.querySelector('.golden-border')
    if (goldenBorder) {
      goldenBorder.style.transform = `translate(${x * 2}px, ${y * 2}px)`
    }
  })
  
  // Reset card position when mouse leaves (open card)
  cardContainer.addEventListener('mouseleave', () => {
    if (!isCardOpen) return
    card3d.style.transform = 'rotateY(180deg) rotateX(0deg) scale(1.02)'
    
    // Reset geometric elements
    const elements = document.querySelectorAll('.geometric-element')
    elements.forEach(el => {
      el.style.transform = 'translate(0, 0) rotate(0deg)'
    })
    
    // Reset golden border
    const goldenBorder = document.querySelector('.golden-border')
    if (goldenBorder) {
      goldenBorder.style.transform = 'translate(0, 0)'
    }
  })
  
  // 3D hover effect on card front when closed
  cardContainer.addEventListener('mousemove', (e) => {
    if (isCardOpen) return
    
    const { left, top, width, height } = cardContainer.getBoundingClientRect()
    const x = (e.clientX - left) / width - 0.5
    const y = (e.clientY - top) / height - 0.5
    
    // Apply subtle 3D transformation
    card3d.style.transform = `rotateY(${x * 15}deg) rotateX(${y * -12}deg)`
    
    // Move geometric elements for parallax
    const elements = document.querySelectorAll('.geometric-element')
    elements.forEach((el, index) => {
      const speed = 0.3 + index * 0.05
      el.style.transform = `translate(${x * speed * 20}px, ${y * speed * 20}px) rotate(${x * speed * 10}deg)`
    })
    
    // Slightly move photo frame
    photoFrame.style.transform = `scale(1.02) translate(${x * 5}px, ${y * 5}px)`
  })
  
  // Reset card position when mouse leaves (closed card)
  cardContainer.addEventListener('mouseleave', () => {
    if (isCardOpen) return
    card3d.style.transform = 'rotateY(0deg) rotateX(0deg)'
    
    // Reset geometric elements
    const elements = document.querySelectorAll('.geometric-element')
    elements.forEach(el => {
      el.style.transform = 'translate(0, 0) rotate(0deg)'
    })
    
    // Reset photo frame
    photoFrame.style.transform = 'scale(1) translate(0, 0)'
  })
  
  // Image loading helper
  function checkImageLoaded() {
    // Check if image loaded successfully
    if (designerPhoto && designerPhoto.complete && designerPhoto.naturalHeight !== 0) {
      console.log('Image loaded successfully')
    } else {
      console.log('Image not found. Using placeholder.')
      // Show placeholder if image fails to load
      const placeholder = document.getElementById('photoPlaceholder')
      if (placeholder) placeholder.style.display = 'flex'
    }
  }
  
  // Check image on load
  if (designerPhoto) {
    designerPhoto.onload = checkImageLoaded
    designerPhoto.onerror = checkImageLoaded
    // Also check immediately in case image is already loaded
    setTimeout(checkImageLoaded, 100)
  }
  
  // Instructions for adding a photo
  console.log(`
    ===========================================
    IMAGE HELP:
    
    If your image isn't showing, make sure:
    1. Your image is in the /public folder
    2. It's named "designer-photo.jpg"
    3. Or update the src in BirthdayCard.js line 15
    
    To use a different image:
    1. Replace "/designer-photo.jpg" with your image path
    2. For images in /public folder, use "/your-image.jpg"
    3. For external images, use full URL
    
    Current path being used: ${designerPhoto ? designerPhoto.src : 'N/A'}
    ===========================================
  `)
}