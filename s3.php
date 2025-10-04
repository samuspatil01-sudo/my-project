<!-- CONTINUING FROM THE PREVIOUS HTML -->

<!-- Contact Section -->
<section id="contact">
  <h2>Contact Us</h2>
  <div style="display: flex; flex-wrap: wrap; gap: 30px; justify-content: space-between; margin-top: 30px;">

    <!-- Contact Form -->
    <div style="flex: 1; min-width: 280px;">
      <form onsubmit="event.preventDefault(); alert('Message sent!');" style="display: flex; flex-direction: column; gap: 15px;">
        <input type="text" placeholder="Your Name" required style="padding: 10px; border: 1px solid #ccc; border-radius: 5px;">
        <input type="email" placeholder="Your Email" required style="padding: 10px; border: 1px solid #ccc; border-radius: 5px;">
        <textarea placeholder="Your Message" rows="5" required style="padding: 10px; border: 1px solid #ccc; border-radius: 5px;"></textarea>
        <button type="submit" class="btn">Send Message</button>
      </form>

      <!-- Social Media Links -->
      <div style="margin-top: 30px;">
        <h3>Follow Us</h3>
        <div style="display: flex; gap: 15px; margin-top: 10px; font-size: 24px;">
          <a href="https://www.facebook.com/KingsukhGuestHouse" target="_blank" title="Facebook">
            <img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" alt="Facebook" width="30">
          </a>
          <a href="https://www.instagram.com/KingsukhGuestHouse" target="_blank" title="Instagram">
            <img src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png" alt="Instagram" width="30">
          </a>
          <a href="https://www.youtube.com/KingsukhGuestHouse" target="_blank" title="YouTube">
            <img src="https://cdn-icons-png.flaticon.com/512/1384/1384060.png" alt="YouTube" width="30">
          </a>
        </div>
      </div>
    </div>

    <!-- Google Map -->
    <div style="flex: 1; min-width: 280px;">
      <h3>Our Location</h3>
      <iframe 
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3683.148093674421!2d88.36389511443413!3d22.57264678517416!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a027716b2c8a317%3A0x3f6c8b0c2df3e428!2sKolkata%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1665330123456" 
        width="100%" 
        height="300" 
        style="border:0; border-radius: 8px;" 
        allowfullscreen="" 
        loading="lazy" 
        referrerpolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>
  </div>
</section>

<!-- Updated Footer -->
<footer>
  &copy; 2025 Kingsukh Guest House. All rights reserved.
</footer>

<!-- Add to existing script -->
<script>
  function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
  }

  renderRooms(); // Call room rendering on page load
</script>
