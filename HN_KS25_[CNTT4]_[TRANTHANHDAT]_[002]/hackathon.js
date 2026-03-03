let movies = [
  { id: 1, name: "attack on titan", time: 90, ticket: 20000 },
  { id: 2, name: "pokemon", time: 60, ticket: 27000 },
  { id: 3, name: "pacific rim", time: 75, ticket: 40000 },
  { id: 4, name: "pirate of caribel", time: 90, ticket: 25000 },
];

function showMovies(list) {
  if (list.length === 0) {
    console.log("Khong co phim");
    return;
  }

  list.forEach((m) => {
    console.log(
      `ID: ${m.id} | Ten phim: ${m.name} | Thoi gian chieu:  ${m.time} | Gia ve: ${m.ticket}`,
    );
  });
}

function addMoives() {
  let id = +prompt("Nhap ID:");
  if (movies.some((m) => m.id === id)) {
    alert("Id da ton tai!");
    return;
  }

  let name = prompt("Nhap ten:");
  if (!name) {
    alert("Ten khong duoc rong!");
    return;
  }
  if (movies.some((m) => m.name === name)) {
    alert("Phim da ton tai!");
    return;
  }

  let time = +prompt("Nhap thoi gian chieu:");
  if (isNaN(time) || time <= 0) {
    alert("Thoi gian khong hop le");
    return;
  }
  let ticket = +prompt("Nhap gia ve:");
  if (isNaN(ticket) || ticket <= 0) {
    alert("Gia ve khong hop le");
    return;
  }

  movies.push({ id, name, time, ticket });

  alert("Da them phim " + name);
}

function removeMoives() {
  let id = +prompt("Nhap id can xoa:");

  let index = movies.findIndex((m) => m.id === id);

  if (index === -1) {
    alert("Khong tim thay ID!");
    return;
  }

  let confirmDelete = prompt("Xoa phim nay? (co/khong)");
  if (confirmDelete.toLowerCase() === "co") {
    movies.splice(index, 1);
    alert("Da xoa");
  }
}

// const addMovie = (arr) => {
//   let idVali=1;
//   let id = Number(prompt(`Nhap id phim muon them: `));
//   for(let i=0;i<arr.length;i++){
//     if(id==arr[i].id){
//         idVali = 0
//     }
//   }
//   if(idVali == 0){
//     alert("Id da ton tai, moi nhap lai")
//   }
//   let name = prompt(`Nhap ten phim`).toLowerCase();
//   let named = arr.every((element)=>{
//     element.name == name
//   })
//   console.log(named)
// };
// addMovie(movies);

function updateMoive() {
  let name = prompt("Nhap phim can sua:").toLowerCase;
  let movie = movies.find((m) => m.name === name);

  if (!movie) {
    alert("Khong tim thay!");
    return;
  }

  console.log("Thong tin hien tai:", movie); //
  //   let newName = prompt("Nhap ten moi:");
  //   if (newName){
  //     movie.name = newName;
  //   }

  let newTime = prompt("Nhap thoi gian:");
  if (isNaN(time) || time <= 0) {
    movie.time = newTime;
  }

  let newTicket = +prompt("Nhap gia tien moi:");
  if (!isNaN(newTicket) && newTicket !== 0) {
    movie.ticket = newTicket;
  }

  alert("Da cap nhat phim  " + name);
}

function searchMoives() {
  let choice = prompt("1. Tim theo ten 2. Tim theo thoi gian chieu");

  if (choice == 1) {
    let keyword = prompt("Nhap ten:").toLowerCase();

    let result = movies.filter((t) => t.name.toLowerCase().includes(keyword));

    showMovies(result);
  } else if (choice == 2) {
    let value = +prompt("Nhập X:");

    let result = movies.filter((t) => Math.abs(t.time) == value);

    showMovies(result);
  }
}

function filterMovies() {
  let timeFilter = +prompt(`Nhap thoi gian chieu: `);

  let result = [];
  result = movies.filter((t) => t.time === timeFilter);
  showMovies(result);
}

// function totalPrice(){
//     movies.reduce((a, b )=>{
//         return a+b.;
//     })
// }
function sortMovies() {
  let choice = prompt("1. Tang dan\n2. Giam dan");

  let copied = [...movies];

  if (choice == 1) {
    copied.sort((a, b) => a - b);
  } else if (choice == 2) {
    copied.sort((a, b) => b - a);
  }

  showMovies(copied);
}

let choice;
do {
  choice = prompt(`
=======MENU Chuc Nang=======
1. Them phim
2. Xoa phim
3. Hien thi danh sach phim
4. Cap nhat thong tin phim
5. Tim phim
6. Loc phim theo thoi gian
7. Tinh tong so tien cho toan bo ve
8. Sap xep phim thao gia ve
    `);

  switch (choice) {
    case "1":
      addMoives(movies);
      break;
    case "2":
      removeMoives(movies);
      break;
    case "3":
      showMovies(movies);
      break;
    case "4":
      updateMoive(movies);
      break;
    case "5":
      searchMoives(movies);
      break;
    case "6":
      filterMovies(movies);
      break;
    case "7":
      break;
    case "8":
      sortMovies(movies);
      break;
    case "0":
      alert(`Ban da thoat chuong trinh`);
      break;
    default:
      break;
  }
} while (choice !== "0");
