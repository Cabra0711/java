const changeTheme = document.getElementById('cambiarTema');

const aplicarTema = (color) => {
    if (color === 'dark') {
        document.body.classList.add('bg-dark', 'text-white');
        document.body.classList.remove('bg-white', 'text-dark');
    } else {
        document.body.classList.add('bg-white', 'text-dark');
        document.body.classList.remove('bg-dark', 'text-white');
    }

    changeTheme.value = color;
};

const temaGuardado = localStorage.getItem('ratherTheme');
aplicarTema(temaGuardado); 

changeTheme.addEventListener('change', () => {
    const seleccion = changeTheme.value;
    localStorage.setItem('ratherTheme', seleccion);
    aplicarTema(seleccion); 
})