

// document.getElementById("newsImage").addEventListener("change", function(e) {
//   const file = e.target.files[0];
//   const imgPreview = document.getElementById("imgPreview");
//   if (file) {
//     imgPreview.src = URL.createObjectURL(file);
//     imgPreview.classList.remove("hidden");
//   } else {
//     imgPreview.classList.add("hidden");
//   }
// });

// document.getElementById("predictionForm").addEventListener("submit", async (e) => {
//   e.preventDefault();

//   const newsText = document.getElementById("newsText").value;
//   const newsImage = document.getElementById("newsImage").files[0];
//   const loader = document.getElementById("loader");
//   const resultCard = document.getElementById("resultCard");
//   const resultText = document.getElementById("resultText");

//   if (!newsText || !newsImage) {
//     alert("Please enter text and upload an image.");
//     return;
//   }

//   const formData = new FormData();
//   formData.append("text", newsText);
//   formData.append("image", newsImage);

//   loader.classList.remove("hidden");
//   resultCard.classList.add("hidden");

//   try {
//     const response = await fetch("http://127.0.0.1:5000/predict", {
//       method: "POST",
//       body: formData,
//     });

//     if (!response.ok) {
//       const errText = await response.text();
//       loader.classList.add("hidden");
//       resultCard.classList.remove("hidden");
//       resultText.textContent = "Server error: " + response.status + " — " + errText;
//       resultText.style.color = "#ffcc00";
//       return;
//     }

//     const data = await response.json();
//     loader.classList.add("hidden");
//     resultCard.classList.remove("hidden");

//     if (data.prediction) {
//       resultText.textContent = data.prediction === "FAKE"
//         ? "🚨 This news is likely FAKE!"
//         : "✅ This news appears to be REAL.";
//       resultText.style.color = data.prediction === "FAKE" ? "#ff4d4d" : "#00ff99";
//     } else if (data.error) {
//       resultText.textContent = "Server error: " + data.error;
//       resultText.style.color = "#ffcc00";
//     } else {
//       resultText.textContent = "Error: Invalid response from server.";
//       resultText.style.color = "#ffcc00";
//     }
//   } catch (error) {
//     loader.classList.add("hidden");
//     resultCard.classList.remove("hidden");
//     resultText.textContent = "Server not reachable. Check backend connection. " + error;
//     resultText.style.color = "#ffcc00";
//   }
  

// });



document.getElementById("newsImage").addEventListener("change", function(e) {
  const file = e.target.files[0];
  const imgPreview = document.getElementById("imgPreview");
  if (file) {
    imgPreview.src = URL.createObjectURL(file);
    imgPreview.classList.remove("hidden");
  } else {
    imgPreview.classList.add("hidden");
  }
});

document.getElementById("predictionForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const newsText = document.getElementById("newsText").value;
  const newsImage = document.getElementById("newsImage").files[0];
  const loader = document.getElementById("loader");
  const resultCard = document.getElementById("resultCard");
  const resultText = document.getElementById("resultText");
  const submitBtn = document.getElementById("submitBtn");

  if (!newsText || !newsImage) {
    alert("Please enter text and upload an image.");
    return;
  }

  const formData = new FormData();
  formData.append("text", newsText);
  formData.append("image", newsImage);

  // Show loader and hide previous results
  loader.classList.remove("hidden");
  resultCard.classList.add("hidden");
  submitBtn.disabled = true;

  try {
    const response = await fetch("http://127.0.0.1:5000/predict", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      const errText = await response.text();
      loader.classList.add("hidden");
      resultCard.classList.remove("hidden");
      resultText.textContent = "Server error: " + response.status + " — " + errText;
      resultText.style.color = "#ffcc00";
      submitBtn.disabled = false;
      return;
    }

    const data = await response.json();

    // Hide loader and show result container
    loader.classList.add("hidden");
    resultCard.classList.remove("hidden");

    if (data.prediction) {
      resultText.textContent = data.prediction === "FAKE"
        ? "🚨 This news is likely FAKE!"
        : "✅ This news appears to be REAL.";
      resultText.style.color = data.prediction === "FAKE" ? "#ff4d4d" : "#00ff99";
    } else if (data.error) {
      resultText.textContent = "Server error: " + data.error;
      resultText.style.color = "#ffcc00";
    } else {
      resultText.textContent = "Error: Invalid response from server.";
      resultText.style.color = "#ffcc00";
    }

    // Keep the prediction result visible for at least 4 seconds
    await new Promise(resolve => setTimeout(resolve, 4000));

    // Re-enable submit button for next input
    submitBtn.disabled = false;

  } catch (error) {
    loader.classList.add("hidden");
    resultCard.classList.remove("hidden");
    resultText.textContent = "Server not reachable. Check backend connection. " + error;
    resultText.style.color = "#ffcc00";
    submitBtn.disabled = false;
  }
});
