let isEditing = false;

function submitForm() {
    if (isEditing) {
        updateUser();
    } else {
        addUser();
    }
}

function editUser(id, name, email) {
    document.getElementById("userId").value = id;
    document.getElementById("name").value = name;
    document.getElementById("email").value = email;
    document.getElementById("password").value = '';
    
    document.getElementById("submitBtn").innerHTML = '<i class="ph ph-check-circle"></i> Update Member';
    document.getElementById("cancelBtn").style.display = "flex";
    document.getElementById("formTitle").innerHTML = "Edit Member";
    
    isEditing = true;
}

function cancelEdit() {
    document.getElementById("userId").value = '';
    document.getElementById("name").value = '';
    document.getElementById("email").value = '';
    document.getElementById("password").value = '';
    
    document.getElementById("submitBtn").innerHTML = '<i class="ph ph-user-plus"></i> Add Member';
    document.getElementById("cancelBtn").style.display = "none";
    document.getElementById("formTitle").innerHTML = "Add New Member";
    
    isEditing = false;
}

function updateUser() {
    const id = document.getElementById("userId").value;
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (!name || !email) {
        alert("Please fill out name and email fields.");
        return;
    }

    const payload = { name: name, email: email };
    if (password) {
        payload.password = password;
    }

    fetch('/update/' + id, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
    })
    .then(response => {
        if (!response.ok) {
            return response.json().then(err => { throw new Error(err.message || "Failed to update user."); });
        }
        return response.json();
    })
    .then(data => {
        if (data.status === "updated") {
            window.location.reload();
        } else {
            alert("Error updating user: " + (data.message || ""));
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert("Failed to update user.");
    });
}

function addUser() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (!name || !email || !password) {
        alert("Please fill out all fields.");
        return;
    }

    fetch('/add', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name: name, email: email, password: password })
    })
    .then(response => {
        if (!response.ok) {
            return response.json().then(err => { throw new Error(err.message || "Failed to add user."); });
        }
        return response.json();
    })
    .then(data => {
        if (data.status === "success") {
            // Reload the page to show the newly added user
            window.location.reload();
        } else {
            alert("Error adding user: " + data.message);
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert("Failed to add user.");
    });
}

function deleteUser(id) {
    if (!confirm("Are you sure you want to delete this user?")) {
        return;
    }

    fetch('/delete/' + id, {
        method: 'DELETE'
    })
    .then(response => response.json())
    .then(data => {
        if (data.status === "deleted") {
            window.location.reload();
        } else {
            alert("Error deleting user.");
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert("Failed to delete user.");
    });
}

function askAI() {
    const queryInput = document.getElementById("ai-query");
    const query = queryInput.value;
    if (!query) return;

    const chatlog = document.getElementById("chatlog");
    
    chatlog.innerHTML += `
        <div class="chat-message user-message">
            <i class="ph-fill ph-user"></i>
            <div class="msg-content">${query}</div>
        </div>
    `;
    
    chatlog.scrollTop = chatlog.scrollHeight;
    queryInput.value = '';

    fetch('/ask', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ query: query })
    })
    .then(response => response.json())
    .then(data => {
        if (data.response) {
            chatlog.innerHTML += `
                <div class="chat-message ai-message">
                    <i class="ph-fill ph-robot"></i>
                    <div class="msg-content">${data.response}</div>
                </div>
            `;
        } else {
            chatlog.innerHTML += `
                <div class="chat-message ai-message">
                    <i class="ph-fill ph-warning-circle" style="color: var(--danger)"></i>
                    <div class="msg-content" style="color: var(--danger)">${data.error}</div>
                </div>
            `;
        }
        chatlog.scrollTop = chatlog.scrollHeight;
    })
    .catch(error => {
        console.error('Error:', error);
        chatlog.innerHTML += `
            <div class="chat-message ai-message">
                <i class="ph-fill ph-warning-circle" style="color: var(--danger)"></i>
                <div class="msg-content" style="color: var(--danger)">Failed to get response from AI. Make sure Ollama is running.</div>
            </div>
        `;
        chatlog.scrollTop = chatlog.scrollHeight;
    });
}
