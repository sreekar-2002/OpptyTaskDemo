// VARIABLES BUTTONS
function showVar(type) {
  const output = document.getElementById("varOutput");

  if (!output) {
    console.error("varOutput not found");
    return;
  }

  if (type === "let") {
    output.innerHTML = "let name = 'Sreekar'; 👉 value can change";
  } 
  else if (type === "const") {
    output.innerHTML = "const age = 22; 👉 cannot change";
  } 
  else if (type === "var") {
    output.innerHTML = "var city = 'Hyderabad'; 👉 old method";
  }
}

// DATA TYPES BUTTONS
function showType(type) {
  const output = document.getElementById("typeOutput");

  if (!output) {
    console.error("typeOutput not found");
    return;
  }

  if (type === "string") {
    output.innerHTML = `"Hello" → String`;
  } 
  else if (type === "number") {
    output.innerHTML = `100 → Number`;
  } 
  else if (type === "boolean") {
    output.innerHTML = `true / false → Boolean`;
  } 
  else if (type === "object") {
    output.innerHTML = `{name: "Sreekar"} → Object`;
  }
}

// RUN CODE BUTTON
function runCode() {
  const code = document.getElementById("code").value;
  const iframe = document.getElementById("preview");

  if (!iframe) {
    console.error("iframe not found");
    return;
  }

  iframe.contentWindow.document.open();
  iframe.contentWindow.document.write(code);
  iframe.contentWindow.document.close();
}


