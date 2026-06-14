function square() {
    const result = Number(document.getElementById('number').value);
    const value = result ** 2;
    document.getElementById('binhPhuong').innerHTML = "Bình phương: " + value;
}
function area() {
    const radius = Number(document.getElementById('radius').value);
    const area = Math.PI * (radius * radius);
    document.getElementById('area').innerHTML = "Diện tích: " + area;
}
function perimeter() {
    const radius = Number(document.getElementById('radius').value);
    const perimeter = Math.PI * 2 * radius;
    document.getElementById('perimeter').innerHTML = "Chu vi: " + perimeter;
}
function factorial() {
    const n = Number(document.getElementById('number1').value);
    if (isNaN(n) || n < 0) {
        document.getElementById('giaithua').innerHTML = "Nhập số hợp lệ ≥ 0";
        return;
    }
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }
    document.getElementById('giaithua').innerHTML = "Giai thừa: " + result;
}
function checkNumber() {
    const result = document.getElementById('checkNumber').value;
    if (result.length == 0) {
        document.getElementById('check').innerHTML = "false";
        return false;
    }
    for (let i = 0; i < result.length; i++) {
        let char = result[i];
        if (char < "0" || char > "9") {
            document.getElementById('check').innerHTML = "false";
            return false;
        }
    }
    document.getElementById('check').innerHTML = "true";
    return true;
}
function minNumber() {
    const a = parseInt(document.getElementById('minNumber1').value);
    const b = parseInt(document.getElementById('minNumber2').value);
    const c = parseInt(document.getElementById('minNumber3').value);
    if (isNaN(a) || isNaN(b) || isNaN(c)) {
        document.getElementById('min').innerHTML = "Vui lòng nhập đủ 3 số!";
        return;
    }
    const min = (a < b) ?
        ((a < c) ? a : c)
        : ((b < c) ? b : c);
    document.getElementById('min').innerHTML = "Số nhỏ nhất: " + min;
}
function checkOut() {
    const result = parseInt(document.getElementById('songuyen').value);
    if (result.length == 0) {
        document.getElementById('checkk').innerHTML = "false";
        return false;
    }
    for (let i = 0; i < result.length; i++) {
        let char = result[i];
        if (char < "0" || char > "9") {
            document.getElementById('checkk').innerHTML = "false";
            return false;
        }
    }
    if (result <= 0) {
        document.getElementById('checkk').innerHTML = "false";
        return false;
    }
    document.getElementById('checkk').innerHTML = "true";
    return true;
}
function swapNumbers() {
    let input1 = document.getElementById('songuyen1').value;
    let input2 = document.getElementById('songuyen2').value;
    if (input1 === "" || input2 === "") {
        document.getElementById('swap').innerHTML = "Vui lòng nhập đủ cả 2 số!";
        return;
    }
    let temp = input1;
    input1 = input2;
    input2 = temp;
    document.getElementById('swap').innerHTML = "Số thứ nhất: " + input1 + " Số thứ hai: " + input2;
}
function reverseArrayManual() {
    let rawInput = document.getElementById('arrayInput').value;
    if (rawInput.trim() === "") {
        document.getElementById('swapResult').innerHTML = "Vui lòng nhập mảng!";
        return;
    }
    let arr = rawInput.split(',').map(item => item.trim());
    let n = arr.length;
    for (let i = 0; i < Math.floor(n / 2); i++) {
        let temp = arr[i];
        arr[i] = arr[n - 1 - i];
        arr[n - 1 - i] = temp;
    }
    document.getElementById('swapResult').innerHTML = "Mảng sau khi hoán đổi: [" + arr.join(', ') + "]";
}
function checkCharacter() {
    let rawArray = document.getElementById('arrayInput1').value;
    let charToFind = document.getElementById('charInput').value;
    let resultPlace = document.getElementById('searchResult');
    if (rawArray.length === 0 || charToFind.length === 0) {
        resultPlace.innerHTML = "Vui lòng nhập đầy đủ mảng và ký tự cần tìm!";
        return;
    }
    let arr = rawArray.split(',').map(item => item.trim());
    let count = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === charToFind) {
            count++;
        }
    }
    if (count > 0) {
        resultPlace.innerHTML = "Kết quả: Ký tự '" + charToFind + "' xuất hiện " + count + " lần.";
    } else {
        resultPlace.innerHTML = "Kết quả: -1 (Không tìm thấy)";
    }
}