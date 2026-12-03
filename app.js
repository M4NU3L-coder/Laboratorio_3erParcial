import express from "express";

const app = express();

//middleware para recibir body
// codigo que se utiliza antes que se ejecute las peticiones

app.use(express.json());


app.get("/", (req, res)=> {
    res.send("<h1>Hola, Mundo</h1>");
});

const usuarios =[
    {id:1, nombre: "Juan Manuel"},
    {id:2, nombre: "Maria"},
];

// GET TODOS LOS USUARIOS

app.get("/usuarios", (req, res)=>{
    res.json(usuarios);
});

//GET USUARIOS POR ID
app.get("/usuarios/:id", (req, res)=>{
    const usuariosId = parseInt(req.params.id);
    
    const usuario = usuarios.find((u)=> u.id === usuariosId);
    
    console.log(usuario)

    if(!usuario){
        return res.status(404).json({ error: "Usuario no encontrado" });
    }
    res.json(usuario);
});

//POST crear un nuevo usuario

app.post("/usuarios", (req, res)=> {
    console.log({Body: req.body});
    const nuevoUsuario ={
        id: usuarios.length + 1,
        ...req.body,
    };
    usuarios.push(nuevoUsuario);
    res.json(nuevoUsuario);
});

//put actualizar un usuario

app.put('/usuarios/:id', (req, res)=>{
    const usuariosId = parseInt(req.params.id);
    const usuarioIndex = usuarios.findIndex((user)=> user.id === usuariosId);


    if(usuarioIndex === -1){
        return res.status(404).json({error: "Usuario no encontrado"});
    }

    usuarios[usuarioIndex] = {
        ...usuarios[usuarioIndex],
        ...req.body,
    };

    res.json(usuarios[usuarioIndex]);
});

///DELETE eliminar un usuario

app.delete("/usuarios/:id", (req, res)=>{
    const usuariosId = parseInt(req.params.id);

    const usuarioIndex = usuarios.findIndex((user)=> user.id === usuariosId)

    if(usuarioIndex === -1){
        return res.status(404).json({error: "Usuario no encontrado"});
    }

    usuarios.splice(usuarioIndex, 1);

    res.status(204).end();

})

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Servidor escuchando en: http://localhost:${PORT}`);
});

