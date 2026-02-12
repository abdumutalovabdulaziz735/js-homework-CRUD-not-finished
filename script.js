let books = [
    { id: 1, title: 'JavaScript boshlang’ich', pages: 1000, genre: 'programming', rating: 4.5},
    { id: 2, title: 'Uzuklar hukmdori', pages: 1200, genre: 'fantasy', rating: 4.9 },
    { id: 3, title: 'CSS chuqur o‘rganish', pages: 700, genre: 'programming', rating: 4.3 },
    { id: 4, title: 'Garri Potter', pages: 800, genre: 'fantasy', rating: 4.8 },
    { id: 5, title: 'JavaScript algoritmlari', pages: 600, genre: 'programming', rating: 4.7 }
]




let box = (id1,id3,id5)=>{
    let cool = books.map(value=>{
        if (value.id == id1){
            return {...value, id: 'id - 1' , title: `kitob:' JavaScript boshlovchilar uchun'`, pages:  '1000 sahifalar va reyting', rating: 4.5 }
        }
        if (value.id == id3){
            return {...value, id:  `id - 3`, title: `kitob:' CSS chuqur o‘rganish'`, pages: '700 sahifalar va reyting', rating: 4.3 }
        }
        if (value.id == id5){
            return {...value, id:  `id - 5`, title: `kitob:' JavaScript algoritmlari'`, pages: '600 sahifalar va reyting', rating: 4.7 }
        }else{
            return value
        }
    })
    cool.sort((a,b)=>a.pages - b.pages)
    return cool.filter(value=>value.id % 2 !== 0)
    
    }
console.log(box(1,3,5));










































