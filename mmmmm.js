// Впишите свои данные
var student = "Фамилия Имя Отчество, группа ХХ-000";

// Сообщение при щелчке на поле формы
function showStudent() {
  alert("Код прислал студент: " + student);
}

// Показывает подменю выбранного пункта и скрывает остальные.
// Повторный щелчок закрывает подменю.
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
