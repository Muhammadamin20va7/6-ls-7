const inputName = document.getElementById('name')
const inputPassword = document.getElementById('password')
const sentBtn = document.getElementById('sentBtn')


let accauntStydent = [
        {
        stydentId: 1110,
        stydentPassword: 2011,
        stydentName: 'Muhammadamin',
        stydentGroup: 'NF2074',
        teacherName: 'Shifu😎',
        studentCoin: 735,
        studentEnergy: 3104

    },
    {
        stydentId: 1107,
        stydentPassword: 2017,
        stydentName: 'odil',
        stydentGroup: 'NF2074',
        teacherName: 'Shifu😎',
        studentCoin: 1138,
        studentEnergy: 1030

    },

]

sentBtn.addEventListener('click', () => {
    const userId = Number(inputName.value); // Raqamga aylantirdik
    const userPassword = Number(inputPassword.value);

    const foundStudent = accauntStydent.find(student =>
        student.stydentId === userId && student.stydentPassword === userPassword
    );

    if (foundStudent) {
        alert('Siz: ' + foundStudent.stydentName);
        window.location.href = "salom.html"
        localStorage.setItem("student" ,JSON.stringify(foundStudent) )
    } else {
        alert('Login yoki parol noto‘g‘ri!');
    }
});
