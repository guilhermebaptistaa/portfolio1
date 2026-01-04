emailjs.init("3eX_zqXEGNgaYgpvI");

document.getElementById("contact-form").addEventListener("submit", function (event) {
    event.preventDefault();

    const formData = {
        name: document.getElementById("nome").value,
        tel: document.getElementById("tel").value,
        email: document.getElementById("email").value
    }
    const serviceId = "service_end7fja";
    const templetId = "template_03oqad3";
    const submitButtom = document.getElementById("submit-button");
    submitButtom.textContent = "Enviando...";
    submitButtom.disabled = true;

    emailjs.send(serviceId, templetId, formData)
        .then(() => {
            Toastify({

                text: "Email-enviado com sucesso",
                duration: 2000,
                style:{
                    background:" #0f83e7",
                    color:"black",
                     fontweight: "bold"
                }
            }).showToast();

            document.getElementById("contact-form").reset();
        })

        .catch((error) => {
            Toastify({

                text: "Erro ao enviar o E-mail",
                duration: 2000,
                style:{
                    background:"red",
                    color:"black"
                }
            }).showToast();


            console.error("Erro ao enviar", error);
        })

        .finally(() => {
            submitButtom.textContent = "Enviar mensagem"
            submitButtom.disabled = false;
        })


});