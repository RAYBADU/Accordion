const accordionText1 = document.getElementById("accordion-text1");
const accordionText2 = document.getElementById("accordion-text2");
const accordionText3 = document.getElementById("accordion-text3");
const addBtn1 = document.getElementById("plus-icon1");
const addBtn2 = document.getElementById("plus-icon2");
const addBtn3 = document.getElementById("plus-icon3");
const minusIcon = document.getElementById("minus-icon");
const defaultAnswer = document.getElementById("default-answer");

addBtn1.addEventListener("click", () => {
  if (addBtn1.getAttribute("src") === "icon-plus.svg") {
    accordionText1.textContent =
      "Yes, Frontend Mentor offers both free and premium coding challenges, with the free   option providing access to a range of projects suitable for all skill levels";
    addBtn1.setAttribute("src", "icon-minus.svg");
    accordionText1.style.display = "block";
  } else {
    addBtn1.setAttribute("src", "icon-plus.svg");
    accordionText1.style.display = "none";
  }
});

addBtn2.addEventListener("click", () => {
  if (addBtn2.getAttribute("src") === "icon-plus.svg") {
    accordionText2.textContent =
      "Yes, you can use projects completed on Frontend Mentor in your portfolio. It's an excellent way to showcase your skills to potential employers! ";
    addBtn2.setAttribute("src", "icon-minus.svg");
    accordionText2.style.display = "block";
  } else {
    addBtn2.setAttribute("src", "icon-plus.svg");
    accordionText2.style.display = "none";
  }
});

addBtn3.addEventListener("click", () => {
  if (addBtn3.getAttribute("src") === "icon-plus.svg") {
    accordionText3.textContent =
      "  The best place to get help is inside Frontend Mentor's Discord community. There's a help channel where you can ask questions and seek support from other community members.";
    addBtn3.setAttribute("src", "icon-minus.svg");
    accordionText3.style.display = "block";
  } else {
    addBtn3.setAttribute("src", "icon-plus.svg");
    accordionText3.style.display = "none";
  }
});

minusIcon.addEventListener("click", () => {
  if (minusIcon.getAttribute("src") === "icon-minus.svg") {
    minusIcon.setAttribute("src", "icon-plus.svg");
    defaultAnswer.style.display = "none";
  } else {
    minusIcon.setAttribute("src", "icon-minus.svg");
    defaultAnswer.style.display = "block";
  }
});
