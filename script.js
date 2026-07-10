function handleSubmit(event) {
    // Ngăn chặn form tự tải lại trang
    event.preventDefault();

    // 1. Lấy giá trị từ input và chuyển sang số nguyên
    const start = parseInt(document.getElementById("startNumber").value);
    const end = parseInt(document.getElementById("endNumber").value);
    
    let sum = 0;

    // 2. Tìm giá trị nhỏ nhất và lớn nhất để đảm bảo vòng lặp chạy đúng
    let min = Math.min(start, end);
    let max = Math.max(start, end);

    // 3. Vòng lặp từ số đầu đến số cuối
    for (let i = min; i <= max; i++) {
        // Kiểm tra số chia hết cho 3
        if (i % 3 === 0) {
            sum += i; // Cộng dồn vào biến tổng
        }
    }

    // 4. In kết quả ra trình duyệt
    document.getElementById("result").innerText = "Tổng các số chia hết cho 3 là: " + sum;
}