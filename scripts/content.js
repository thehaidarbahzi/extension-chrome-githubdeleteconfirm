const targetNode = document.body;
const config = { childList: true, subtree: true };

const observer = new MutationObserver(() => {
  const verifyInput = document.querySelector(
    "#repo-delete-proceed-button-container input[type='hidden']",
  );
  const verificationField = document.querySelector("#verification_field");
  const confirmButton = document.querySelector("#repo-delete-proceed-button");

  if (!verifyInput || !verificationField || !confirmButton) return;

  verificationField.value = verifyInput.value;
  verificationField.dispatchEvent(new Event("input", { bubbles: true }));
  verificationField.dispatchEvent(new Event("change", { bubbles: true }));

  confirmButton.disabled = false;
});

observer.observe(targetNode, config);
