function changeNavbarColor() {
  const headerPosition = document.getElementsByTagName("header")[0].offsetHeight;
  const navbarPosition = document.getElementsByTagName("nav")[0].offsetHeight;
  const navbar = document.getElementsByTagName("nav")[0];
  const yAxis = window.scrollY;
  const navbarButton = document.getElementsByClassName("started")[0];

  if (yAxis + navbarPosition > headerPosition) {
    navbar.classList.add("color-change");
    navbarButton.classList.add("button-color-change");
  } else {
    navbar.classList.remove("color-change");
    navbarButton.classList.remove("button-color-change");
  }
}

setInterval(changeNavbarColor, 16.6);
