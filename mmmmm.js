
var student = "Коломытцев Егор Владиславович, группа ЖМК-201";


function showStudent() {
  alert("Код прислал студент: " + student);
}


function showMenu(id) {
  var list = ["sub1", "sub2", "sub3", "sub4"];
  for (var i = 0; i < list.length; i++) {
    var block = document.getElementById(list[i]);
    if (list[i] == id && block.style.display != "block") {
      block.style.display = "block";
    } else {
      block.style.display = "none";
    }
  }
}
