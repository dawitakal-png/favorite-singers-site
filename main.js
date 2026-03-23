// JSON object storing singer information
const singers = [
    { name: "Drake", song: "God's Plan", hometown: "Toronto" },
    { name: "Taylor Swift", song: "Shake It Off", hometown: "Pennsylvania" },
    { name: "The Weeknd", song: "Blinding Lights", hometown: "Toronto" },
    { name: "Beyoncé", song: "Halo", hometown: "Houston" }
];

// Run function when page loads
window.onload = function () {

    // Get table body element by ID
    const table = document.getElementById("singerTable");

    // Loop through each singer in JSON array
    singers.forEach(singer => {

        // Add a new row to the table with singer data
        table.innerHTML += `
            <tr>
                <td>${singer.name}</td>
                <td>${singer.song}</td>
                <td>${singer.hometown}</td>
            </tr>
        `;
    });
};