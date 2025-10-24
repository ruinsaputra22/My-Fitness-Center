<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Contact | My Fitness Center</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>My Fitness Center</h1>
    <nav>
      <ul>
        <li><a href="index.html">Home</a></li>
        <li><a href="about.html">About</a></li>
        <li><a href="contact.php" class="active">Contact</a></li>
      </ul>
    </nav>
  </header>

  <section class="contact">
    <h2>Contact Us</h2>
    <p>Jika kamu ingin bergabung dengan kami atau punya pertanyaan, silakan hubungi kami di bawah ini:</p>

    <?php
      echo "<p><strong>Email:</strong> info@myfitnesscenter.com</p>";
      echo "<p><strong>Telepon:</strong> +62 812 3456 7890</p>";
      echo "<p><strong>Alamat:</strong> Jl. Kebugaran No.10, Malang</p>";
    ?>
  </section>

  <footer>
    <p>&copy; 2025 My Fitness Center | All Rights Reserved</p>
  </footer>
</body>
</html>
