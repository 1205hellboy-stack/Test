// FIX: Initial highestZ value set to the total number of papers,
// so the first paper (Note 1) gets the highest z-index.
let highestZ = document.querySelectorAll('.paper').length; // Total number of paper divs

class Paper {
  holdingPaper = false;
  mouseTouchX = 0;
  mouseTouchY = 0;
  mouseX = 0;
  mouseY = 0;
  prevMouseX = 0;
  prevMouseY = 0;
  velX = 0;
  velY = 0;
  rotation = Math.random() * 30 - 15;
  currentPaperX = Math.random() * 200 - 100; 
  currentPaperY = Math.random() * 200 - 100; 
  rotating = false;

  init(paper) {
    // Apply the initial random position and rotation immediately
    paper.style.transform = `translateX(${this.currentPaperX}px) translateY(${this.currentPaperY}px) rotateZ(${this.rotation}deg)`;
    
    // FIX: Set initial z-index in reverse order.
    // The first paper in HTML (Note 1) will get highestZ, then it will decrease.
    paper.style.zIndex = highestZ;
    highestZ -= 1; // Decrement z-index for the next paper

    document.addEventListener('mousemove', (e) => {
      if(!this.rotating) {
        this.mouseX = e.clientX;
        this.mouseY = e.clientY;
        
        this.velX = this.mouseX - this.prevMouseX;
        this.velY = this.mouseY - this.prevMouseY;
      }
        
      const dirX = e.clientX - this.mouseTouchX;
      const dirY = e.clientY - this.mouseTouchY;
      const dirLength = Math.sqrt(dirX*dirX+dirY*dirY);
      const dirNormalizedX = dirX / dirLength;
      const dirNormalizedY = dirY / dirLength;

      const angle = Math.atan2(dirNormalizedY, dirNormalizedX);
      let degrees = 180 * angle / Math.PI;
      degrees = (360 + Math.round(degrees)) % 360;
      if(this.rotating) {
        this.rotation = degrees;
      }

      if(this.holdingPaper) {
        if(!this.rotating) {
          this.currentPaperX += this.velX;
          this.currentPaperY += this.velY;
        }
        this.prevMouseX = this.mouseX;
        this.prevMouseY = this.mouseY;

        paper.style.transform = `translateX(${this.currentPaperX}px) translateY(${this.currentPaperY}px) rotateZ(${this.rotation}deg)`;
      }
    })

    paper.addEventListener('mousedown', (e) => {
      if(this.holdingPaper) return; 
      this.holdingPaper = true;
      
      // When a paper is clicked, it still goes to the highest z-index
      paper.style.zIndex = 9999; // A very high z-index when picked up
      // No need to increment/decrement highestZ here as we're managing initial stack separately

      if(e.button === 0) {
        this.mouseTouchX = this.mouseX;
        this.mouseTouchY = this.mouseY;
        this.prevMouseX = this.mouseX;
        this.prevMouseY = this.mouseY;
      }
      if(e.button === 2) {
        this.rotating = true;
      }
    });
    window.addEventListener('mouseup', () => {
      this.holdingPaper = false;
      this.rotating = false;
      // Optional: Reset z-index to its original position or a lower value if not held
      // For simplicity, we keep it high once picked up to avoid issues.
    });
  }
}

const papers = Array.from(document.querySelectorAll('.paper'));

// No change needed here, the init function handles the initial z-index
papers.forEach(paper => {
  const p = new Paper();
  p.init(paper);
});