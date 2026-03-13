function resultado() {
	var radio = document.getElementById("radio").value;
	var area = 3.1416 * radio * radio;
	document.getElementById("resultado").innerHTML = "Area: " + area;

}