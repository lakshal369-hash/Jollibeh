// JotForm Integration Handler
class JotFormHandler {
    constructor() {
        this.init();
    }

    init() {
        // Create and load JotForm AI Agent script
        const script = document.createElement('script');
        script.src = 'https://cdn.jotfor.ms/agent/embedjs/019a15c7a7907641a0a01286cabdcb746edc/embed.js';
        document.head.appendChild(script);
    }

    // Method to show form in a modal
    showForm() {
        const modal = document.createElement('div');
        modal.className = 'jotform-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close-button">&times;</span>
                <iframe
                    id="JotFormIFrame"
                    src="https://form.jotform.com/${this.formId}"
                    style="width:100%; height:100vh; border:none;"
                    scrolling="no"
                >
                </iframe>
            </div>
        `;

        document.body.appendChild(modal);

        // Add event listener to close button
        const closeButton = modal.querySelector('.close-button');
        closeButton.onclick = () => modal.remove();
    }
}

// Add styles for modal
const style = document.createElement('style');
style.textContent = `
    .jotform-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0,0,0,0.5);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1000;
    }

    .modal-content {
        background: white;
        padding: 20px;
        border-radius: 8px;
        position: relative;
        width: 80%;
        max-width: 800px;
        height: 80vh;
    }

    .close-button {
        position: absolute;
        right: 10px;
        top: 10px;
        cursor: pointer;
        font-size: 24px;
    }
`;
document.head.appendChild(style);