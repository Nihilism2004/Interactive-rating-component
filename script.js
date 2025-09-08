const f1 = document.querySelectorAll(".c1");
const submitBtn = document.getElementById("but");
const div1 = document.getElementById("div1");
const div2 = document.getElementById("div2");
const p1 = document.getElementById("p1");
let selectedScore = null;
f1.forEach(btn => {
  btn.addEventListener("click", () => {

    selectedScore = btn.textContent;

   
    f1.forEach(b => b.classList.remove("active"));

   
    btn.classList.add("active");


  });
});
submitBtn.addEventListener("click", () => {
  if (selectedScore) {
    div1.style.display = "none";
    div2.style.display = "block";
    p1.textContent = "You selected " + selectedScore + " out of 5";
  } else {
    alert("لطفاً یک امتیاز انتخاب کنید 🙂");
  }
});