document.getElementById('booking-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const telefono = document.getElementById('telefono').value;
    const data = document.getElementById('data').value;
    const messaggioDiv = document.getElementById('messaggio');

    // Controllo che tutti i campi siano compilati
    if(nome && email && telefono && data) {
        messaggioDiv.innerHTML = `
            <div style="background: #d4edda; color: #155724; padding: 20px; border-radius: 10px; margin-top: 20px; border: 1px solid #c3e6cb;">
                <p>Grazie, la sua richiesta è stata accolta!</p>
                <p>Il prima possibile la contatteremo con le informazioni da lei inserite o ci chiami al numero <strong>333 123 4567</strong>.</p>
            </div>
        `;
        // Pulisce il form dopo l'invio
        this.reset();
    } else {
        messaggioDiv.innerHTML = `<p style="color: red; margin-top: 15px;">Per favore, compila tutti i campi correttamente.</p>`;
    }
});