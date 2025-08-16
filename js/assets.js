// assets.js - Handles CRUD operations for assets

const assetTable = document.getElementById("assetTable");

// Fetch and display assets
async function loadAssets() {
    try {
        const assets = await apiGet("/assets");
        assetTable.innerHTML = "";
        assets.forEach(asset => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${asset.name}</td>
                <td>${asset.type}</td>
                <td>${asset.serialNumber}</td>
                <td>${asset.status}</td>
                <td>${asset.assignedTo ? asset.assignedTo.username : "-"}</td>
                <td>
                    <button class="btn btn-sm btn-primary" onclick="editAsset(${asset.id})">Edit</button>
                    <button class="btn btn-sm btn-danger" onclick="deleteAsset(${asset.id})">Delete</button>
                </td>
            `;
            assetTable.appendChild(row);
        });
    } catch (err) {
        alert(err.message);
    }
}

// Delete asset
async function deleteAsset(id) {
    if (!confirm("Are you sure you want to delete this asset?")) return;
    try {
        await apiDelete(`/assets/${id}`);
        loadAssets();
    } catch (err) {
        alert(err.message);
    }
}

// Example edit function placeholder
function editAsset(id) {
    alert("Edit asset ID: " + id);
}

document.addEventListener("DOMContentLoaded", loadAssets);
