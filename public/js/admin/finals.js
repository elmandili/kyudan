
const final_form = document.getElementById("final_form");
final_form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const form_data = new FormData(final_form);

    try {
        const response = await fetch('/api/final/create', {
            method: 'POST',
            body: form_data
        })

        const result = response.json();
        if (response.ok) {
            alert("Final is created successfuly");
            final_form.reset();
        } else {
            alert("Error: " + result.message || "Something went wrong");
        }

        window.location.reload();
    } catch (error) {

    }
})


async function Remove_Final(id) {
    await fetch('/api/final/remove/' + id, {
        method: "DELETE"
    })

    window.location.reload();
}

console.log("imported");