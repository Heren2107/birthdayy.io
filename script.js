let balloons = []
let popped = 0
const totalBalloons = 21

function initGame() {
  const balloonsContainer = document.getElementById("balloonsContainer")
  balloonsContainer.innerHTML = ""

  balloons = []
  popped = 0
  updateStats()

  document.getElementById("celebrationPage").style.display = "none"
  document.querySelector(".header").style.display = "block"
  document.querySelector(".container").style.display = "flex"

  for (let i = 0; i < totalBalloons; i++) {
    const balloon = document.createElement("button")
    balloon.className = "balloon"
    balloon.setAttribute("data-index", i)
    balloon.textContent = i + 1
    balloon.addEventListener("click", popBalloon)
    balloonsContainer.appendChild(balloon)
    balloons.push({ element: balloon, popped: false })
  }
}

function popBalloon(e) {
  const balloon = e.target
  const index = balloon.getAttribute("data-index")

  if (balloons[index].popped) return

  createConfetti(e.clientX, e.clientY)
  playPopSound()

  balloons[index].popped = true
  balloon.classList.add("popped")
  popped++
  updateStats()

  if (popped === totalBalloons) {
    setTimeout(showCelebration, 500)
  }
}

function createConfetti(x, y) {
  const colors = ["#FF6B9D", "#FFC75F", "#845EC2", "#00D2FC", "#38A3A5"]

  for (let i = 0; i < 8; i++) {
    const confetti = document.createElement("div")
    const randomColor = colors[Math.floor(Math.random() * colors.length)]

    confetti.style.position = "fixed"
    confetti.style.left = x + "px"
    confetti.style.top = y + "px"
    confetti.style.width = "8px"
    confetti.style.height = "8px"
    confetti.style.backgroundColor = randomColor
    confetti.style.borderRadius = "50%"
    confetti.style.pointerEvents = "none"
    confetti.style.zIndex = "1000"

    const angle = (i / 8) * Math.PI * 2
    const velocity = 5
    const vx = Math.cos(angle) * velocity
    const vy = Math.sin(angle) * velocity - 2

    document.body.appendChild(confetti)

    let posX = x
    let posY = y
    const velX = vx
    let velY = vy
    const gravity = 0.2

    const animate = () => {
      posX += velX
      posY += velY
      velY += gravity

      confetti.style.left = posX + "px"
      confetti.style.top = posY + "px"
      confetti.style.opacity = Math.max(0, 1 - (Date.now() - startTime) / 1000)

      if (Date.now() - startTime < 1000) {
        requestAnimationFrame(animate)
      } else {
        confetti.remove()
      }
    }

    const startTime = Date.now()
    animate()
  }
}

function playPopSound() {
  const audioContext = new (window.AudioContext || window.webkitAudioContext)()
  const oscillator = audioContext.createOscillator()
  const gainNode = audioContext.createGain()

  oscillator.connect(gainNode)
  gainNode.connect(audioContext.destination)

  oscillator.frequency.setValueAtTime(800, audioContext.currentTime)
  oscillator.frequency.exponentialRampToValueAtTime(100, audioContext.currentTime + 0.1)

  gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1)

  oscillator.start(audioContext.currentTime)
  oscillator.stop(audioContext.currentTime + 0.1)
}

function updateStats() {
  document.getElementById("popped").textContent = popped
}

function showCelebration() {
  document.getElementById("celebrationPage").style.display = "flex"
  document.querySelector(".header").style.display = "none"
  document.querySelector(".container").style.display = "none"

  createContinuousConfetti()

  for (let i = 0; i < 50; i++) {
    createConfetti(
      window.innerWidth / 2 + (Math.random() - 0.5) * 200,
      window.innerHeight / 2 + (Math.random() - 0.5) * 200,
    )
  }
}

function createContinuousConfetti() {
  const confettiContainer = document.getElementById("celebrationConfetti")
  if (!confettiContainer) return

  for (let i = 0; i < 30; i++) {
    setTimeout(() => {
      const confetti = document.createElement("div")
      const colors = ["#FF6B9D", "#FFC75F", "#845EC2", "#00D2FC", "#38A3A5", "#FFD700"]
      const randomColor = colors[Math.floor(Math.random() * colors.length)]

      confetti.style.position = "fixed"
      confetti.style.left = Math.random() * window.innerWidth + "px"
      confetti.style.top = "-10px"
      confetti.style.width = "8px"
      confetti.style.height = "8px"
      confetti.style.backgroundColor = randomColor
      confetti.style.borderRadius = "50%"
      confetti.style.pointerEvents = "none"
      confetti.style.zIndex = "50"

      confettiContainer.appendChild(confetti)

      const startTime = Date.now()
      const duration = 3000 + Math.random() * 2000

      const animate = () => {
        const elapsed = Date.now() - startTime
        const progress = elapsed / duration

        confetti.style.top = progress * window.innerHeight + "px"
        confetti.style.opacity = Math.max(0, 1 - progress)

        if (progress < 1) {
          requestAnimationFrame(animate)
        } else {
          confetti.remove()
        }
      }

      animate()
    }, i * 100)
  }
}

document.getElementById("resetBtn").addEventListener("click", initGame)
document.getElementById("playAgainBtn").addEventListener("click", initGame)

initGame()
