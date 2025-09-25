    let draggedElement = null;
        let dragOffset = { x: 0, y: 0 };
        let elementCounter = 0;
        let templates = {};
        let savedElements = [];


        // Default template placeholder
        const defaultTemplate = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250"><rect width="400" height="250" fill="%23ffffff" stroke="%23cccccc" stroke-width="2"/><text x="200" y="130" text-anchor="middle" style="fill:%23999;font-size:16px">Template Preview</text></svg>';

        function uploadTemplate(event) {
            const file = event.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    const templateId = 'uploaded_' + Date.now();
                    const templateName = file.name.split('.')[0];
                    
                    // Add to templates object
                    templates[templateId] = e.target.result;
                    
                    // Add to dropdown with small preview image
                    const templateSelect = document.getElementById('template');
                    const option = document.createElement('option');
                    option.value = templateId;
                    option.textContent = templateName;
                    option.style.backgroundImage = `url(${e.target.result})`;
                    option.style.backgroundSize = '20px 12px';
                    option.style.backgroundRepeat = 'no-repeat';
                    option.style.backgroundPosition = '5px center';
                    option.style.paddingLeft = '30px';
                    templateSelect.appendChild(option);
                    
                    // Auto select the uploaded template
                    templateSelect.value = templateId;
                    changeTemplate();
                };
                reader.readAsDataURL(file);
            }
        }

        function changeTemplate() {
            const templateSelect = document.getElementById('template');
            const noTemplate = document.getElementById('no-template');
            const templatePreview = document.getElementById('template-preview');
            const templateImg = document.getElementById('template-img');

            if (templateSelect.value) {
                templateImg.src = templates[templateSelect.value];
                noTemplate.classList.add('hidden');
                templatePreview.classList.remove('hidden');
                
                // Clear existing elements and add default text elements
                clearDraggableElements();
                addDefaultTextElements();
            } else {
                noTemplate.classList.remove('hidden');
                templatePreview.classList.add('hidden');
                clearDraggableElements();
            }
        }

        function clearDraggableElements() {
            const elements = document.querySelectorAll('.draggable-element');
            elements.forEach(el => el.remove());
        }

        function addDefaultTextElements() {
            const companyName = document.getElementById('company-name').value || '4M Plastics';
            const address = document.getElementById('address').value || 'Your Address Here';

            addTextElement(companyName, 40, 60, 'company-text');
            addTextElement(address, 37, 75, 'address-text');
        }

        function uploadLogo(event) {
            const file = event.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    addLogoElement(e.target.result, 40, 20);
                };
                reader.readAsDataURL(file);
            }
        }

        function addLogoElement(src, x, y) {
            // Remove existing logo
            const existingLogo = document.querySelector('.logo-element');
            if (existingLogo) {
                existingLogo.remove();
            }

            const templatePreview = document.getElementById('template-preview');
            const logoEl = document.createElement('img');
            logoEl.src = src;
            logoEl.className = 'draggable-element logo-element';
            logoEl.style.left = x + '%';
            logoEl.style.top = y + '%';
            
            makeDraggable(logoEl);
            // makeResizable(logoEl);
            templatePreview.appendChild(logoEl);
        }

        function addTextElement(text, x, y, id = null) {
            const templatePreview = document.getElementById('template-preview');
            const textEl = document.createElement('div');
            textEl.className = 'draggable-element text-element';
            textEl.contentEditable = true;
            textEl.textContent = text;
            textEl.style.left = x + '%';
            textEl.style.top = y + '%';
            
            if (id) {
                // Remove existing element with same ID
                const existing = document.getElementById(id);
                if (existing) existing.remove();
                textEl.id = id;
            } else {
                textEl.id = 'custom-text-' + (++elementCounter);
            }
            
            makeDraggable(textEl);
            templatePreview.appendChild(textEl);
        }

         function updateCompanyName() {
            const companyName = document.getElementById('company-name').value;
            const companyTextEl = document.getElementById('company-text');
            
            if (companyTextEl) {
                companyTextEl.textContent = companyName || '4M Plastics';
            } else if (companyName && document.getElementById('template-preview').classList.contains('hidden') === false) {
                addTextElement(companyName, 40, 60, 'company-text');
            }
        }

        function updateAddress() {
            const address = document.getElementById('address').value;
            const addressTextEl = document.getElementById('address-text');
            
            if (addressTextEl) {
                addressTextEl.textContent = address || 'Your Address Here';
            } else if (address && document.getElementById('template-preview').classList.contains('hidden') === false) {
                addTextElement(address, 35, 75, 'address-text');
            }
        }





        function makeDraggable(element) {
            element.addEventListener('mousedown', function(e) {
                draggedElement = element;
                element.classList.add('dragging');
                
                const rect = element.getBoundingClientRect();
                dragOffset.x = e.clientX - rect.left;
                dragOffset.y = e.clientY - rect.top;
                
                e.preventDefault();
            });
        }

      document.addEventListener('mousemove', function(e) {
  if (draggedElement) {
    const templatePreview = document.getElementById('template-preview');
    const templateRect = templatePreview.getBoundingClientRect();

    let newX = e.clientX - templateRect.left - dragOffset.x;
    let newY = e.clientY - templateRect.top - dragOffset.y;

    // Boundary constraints (in px)
    newX = Math.max(0, Math.min(newX, templatePreview.offsetWidth - draggedElement.offsetWidth));
    newY = Math.max(0, Math.min(newY, templatePreview.offsetHeight - draggedElement.offsetHeight));

    // ✅ Convert px → %
    let percentX = (newX / templatePreview.offsetWidth) * 100;
    let percentY = (newY / templatePreview.offsetHeight) * 100;

    draggedElement.style.left = percentX + "%";
    draggedElement.style.top = percentY + "%";
  }
});


        document.addEventListener('mouseup', function() {
            if (draggedElement) {
                draggedElement.classList.remove('dragging');
                draggedElement = null;
            }
        });

        function exportLabel() {
            const templatePreview = document.getElementById('template-preview');
            if (templatePreview.classList.contains('hidden')) {
                alert('Please select a template first');
                return;
            }
            
            // Here you would implement the actual export functionality
            // For now, we'll just show an alert
            alert('Export functionality would be implemented here. The label design would be converted to PDF or image format.');
        }

        // Initialize default company name
        document.getElementById('company-name').value = '4M Plastics';





       function selectTemplate(img) {
  // save old positions
  saveDraggableElements();

  // remove active class from all
  document.querySelectorAll(".template-thumb").forEach(el => el.classList.remove("active"));
  img.classList.add("active");

  const noTemplate = document.getElementById("no-template");
  const templatePreview = document.getElementById("template-preview");
  const templateImg = document.getElementById("template-img");

  templateImg.src = img.src;
  noTemplate.classList.add("hidden");
  templatePreview.classList.remove("hidden");

  // clear old elements
  clearDraggableElements();

  // restore them in the same place
  restoreDraggableElements();

    // If no elements yet, add defaults
  if (savedElements.length === 0) {
    addDefaultTextElements();
    addDefaultLogo();
  }

}



// =======================accordion items show code================================

document.querySelectorAll(".accordion-header").forEach(header => {
  header.addEventListener("click", () => {
    header.parentElement.classList.toggle("active");
  });
});

// =================================================================================
// ===========================Default Template show code======================== 


// ✅ Show first thumbnail as default template on load
window.addEventListener("DOMContentLoaded", () => {
  const firstThumb = document.querySelector(".template-thumb");
  if (firstThumb) {
    selectTemplate(firstThumb); // use your existing function
  }
});

// ===============================save logo when template change================================================= 
function saveDraggableElements() {
  savedElements = [];
  document.querySelectorAll(".draggable-element").forEach(el => {
    savedElements.push({
      id: el.id,
      type: el.classList.contains("logo-element") ? "logo" : "text",
      content: el.tagName === "IMG" ? el.src : el.textContent,
      left: el.style.left,
      top: el.style.top,
       fontFamily: el.style.fontFamily,
      fontSize: el.style.fontSize,
      color: el.style.color,
      fontWeight: el.style.fontWeight,
      textAlign: el.style.textAlign
    });
  });
}

function restoreDraggableElements() {
  const templatePreview = document.getElementById("template-preview");

  savedElements.forEach(item => {
    if (item.type === "logo") {
      const logoEl = document.createElement("img");
      logoEl.src = item.content;
      logoEl.className = "draggable-element logo-element";
      logoEl.style.left = item.left;
      logoEl.style.top = item.top;
      makeDraggable(logoEl);
      templatePreview.appendChild(logoEl);
    } else {
      const textEl = document.createElement("div");
      textEl.className = "draggable-element text-element";
      textEl.contentEditable = true;
      textEl.textContent = item.content;
      textEl.style.left = item.left;
      textEl.style.top = item.top;

      // ✅ Restore saved styles
      if (item.fontFamily) textEl.style.fontFamily = item.fontFamily;
      if (item.fontSize) textEl.style.fontSize = item.fontSize;
      if (item.color) textEl.style.color = item.color;
      if (item.fontWeight) textEl.style.fontWeight = item.fontWeight;
      if (item.textAlign) textEl.style.textAlign = item.textAlign;

      if (item.id) textEl.id = item.id;
      makeDraggable(textEl);
      templatePreview.appendChild(textEl);
    }
  });
}

// =================================================================================
function addDefaultLogo() {
  const defaultLogo = "./images/4M_Packs_Logo.svg"; // your default logo path
  addLogoElement(defaultLogo, 40, 30); // left 10%, top 10%
}


// =================================================================================
function updateCompanyStyle() {
  const textEl = document.getElementById("company-text"); // already in template
  if (!textEl) return;

  const font = document.getElementById("company-font").value;
  const size = document.getElementById("company-size").value;
  const color = document.getElementById("company-color").value;

  textEl.style.fontFamily = font;
  textEl.style.fontSize = size + "px";
  textEl.style.color = color;
}

function setAlignment(align) {
  const textEl = document.getElementById("company-text");
  if (textEl) {
    textEl.style.textAlign = align;
  }
}

function toggleBold() {
  const textEl = document.getElementById("company-text");
  if (textEl) {
    textEl.style.fontWeight = 
      textEl.style.fontWeight === "bold" ? "normal" : "bold";
  }
}

// =================================================================================

// Example: update font family
document.getElementById("fontFamilyInput").addEventListener("change", (e) => {
  const selected = document.querySelector(".draggable-element.active");
  if (selected) {
    selected.style.fontFamily = e.target.value;
    saveDraggableElements(); // keep style persistent
  }
});

// Example: update font size
document.getElementById("fontSizeInput").addEventListener("input", (e) => {
  const selected = document.querySelector(".draggable-element.active");
  if (selected) {
    selected.style.fontSize = e.target.value + "px";
    saveDraggableElements();
  }
});

// Example: update color
document.getElementById("colorInput").addEventListener("input", (e) => {
  const selected = document.querySelector(".draggable-element.active");
  if (selected) {
    selected.style.color = e.target.value;
    saveDraggableElements();
  }
});

// Example: toggle bold
document.getElementById("boldBtn").addEventListener("click", () => {
  const selected = document.querySelector(".draggable-element.active");
  if (selected) {
    selected.style.fontWeight =
      selected.style.fontWeight === "bold" ? "normal" : "bold";
    saveDraggableElements();
  }
});

// Example: text alignment
document.getElementById("alignSelect").addEventListener("change", (e) => {
  const selected = document.querySelector(".draggable-element.active");
  if (selected) {
    selected.style.textAlign = e.target.value;
    saveDraggableElements();
  }
});










// Update address text
function updateAddress() {
  const addressEl = document.getElementById("address-text"); // target output
  const inputVal = document.getElementById("address").value;
  if (addressEl) {
    addressEl.textContent = inputVal;
  }
}

// Update style (font, size, color)
function updateAddressStyle() {
  const addressEl = document.getElementById("address-text");
  if (!addressEl) return;

  const font = document.getElementById("address-font").value;
  const size = document.getElementById("address-size").value;
  const color = document.getElementById("address-color").value;

  addressEl.style.fontFamily = font;
  addressEl.style.fontSize = size + "px";
  addressEl.style.color = color;
}

// Alignment
function setAddressAlignment(position) {
  const addressEl = document.getElementById("address-text");
  if (addressEl) {
    addressEl.style.textAlign = position;
  }
}

// Toggle bold
function toggleAddressBold() {
  const addressEl = document.getElementById("address-text");
  if (addressEl) {
    addressEl.style.fontWeight =
      addressEl.style.fontWeight === "bold" ? "normal" : "bold";
  }
}





// function addCustomText() {
//   // check template is visible
//   if (document.getElementById('template-preview').classList.contains('hidden')) {
//     alert('Please select a template first');
//     return;
//   }

//   const input = document.getElementById("custom-text"); // get the input element
//   const text = input.value.trim();

//   if (text) {
//     // create draggable text element
//     addTextElement(text, 10, 10);

//     // clear input after adding
//     input.value = "";
//   }
// }




// Update style
// function updateCustomStyle() {
//   const customEl = document.getElementById("custom-text-output");
//   if (!customEl) return;

//   const font = document.getElementById("custom-font").value;
//   const size = document.getElementById("custom-size").value;
//   const color = document.getElementById("custom-color").value;

//   customEl.style.fontFamily = font;
//   customEl.style.fontSize = size + "px";
//   customEl.style.color = color;
// }
function updateCustomStyle() {
  const customEl = document.querySelector(".draggable-element.active");
  if (!customEl) return;

  const font = document.getElementById("custom-font").value;
  const size = document.getElementById("custom-size").value;
  const color = document.getElementById("custom-color").value;

  customEl.style.fontFamily = font;
  customEl.style.fontSize = size + "px";
  customEl.style.color = color;
  saveDraggableElements();
}


// Alignment
// function setCustomAlignment(position) {
//   const customEl = document.getElementById("custom-text-output");
//   if (customEl) {
//     customEl.style.textAlign = position;
//   }
// }
function setCustomAlignment(position) {
  const customEl = document.querySelector(".draggable-element.active");
  if (customEl) {
    customEl.style.textAlign = position;
    saveDraggableElements();
  }
}
// // Toggle bold
// function toggleCustomBold() {
//   const customEl = document.getElementById("custom-text-output");
//   if (customEl) {
//     customEl.style.fontWeight =
//       customEl.style.fontWeight === "bold" ? "normal" : "bold";
//   }
// }
// Toggle bold
function toggleCustomBold() {
  const customEl = document.querySelector(".draggable-element.active");
  if (customEl) {
    customEl.style.fontWeight =
      customEl.style.fontWeight === "bold" ? "normal" : "bold";
    saveDraggableElements();
  }
}
// =================================================================================
document.addEventListener("click", (e) => {
  document.querySelectorAll(".draggable-element").forEach(el => 
    el.classList.remove("active")
  );
  if (e.target.classList.contains("draggable-element")) {
    e.target.classList.add("active");
  }
});

// =================================================================================
// ---- safer addTextElement that RETURNS the created element ----
function addTextElement(text, x, y, id = null) {
  const templatePreview = document.getElementById('template-preview');
  if (!templatePreview) {
    console.error('addTextElement: #template-preview not found');
    return null;
  }

  const textEl = document.createElement('div');
  textEl.className = 'draggable-element text-element';
  textEl.contentEditable = true;
  textEl.textContent = text;
  textEl.style.left = x + '%';
  textEl.style.top = y + '%';

  if (id) {
    const existing = document.getElementById(id);
    if (existing) existing.remove();
    textEl.id = id;
  } else {
    textEl.id = 'custom-text-' + (++elementCounter);
  }

  makeDraggable(textEl);
  templatePreview.appendChild(textEl);

  return textEl;
}

// ---- single, correct addCustomText ----
function addCustomText() {
  const templatePreview = document.getElementById('template-preview');
  if (!templatePreview || templatePreview.classList.contains('hidden')) {
    alert('Please select a template first');
    return;
  }

  const input = document.getElementById("custom-text");
  if (!input) {
    console.error('addCustomText: #custom-text input not found');
    return;
  }

  const text = input.value.trim();
  if (!text) return; // nothing to add

  // Add the draggable text (10%,10% default position)
  const newEl = addTextElement(text, 10, 10);

  // Make the newly added element the active one so style controls operate on it
  document.querySelectorAll('.draggable-element').forEach(el => el.classList.remove('active'));
  if (newEl) newEl.classList.add('active');

  // Clear input and persist state
  input.value = "";
  saveDraggableElements();
}

// ---- prefer adding event listener instead of inline onclick ----
document.addEventListener('DOMContentLoaded', () => {
  const addBtn = document.getElementById('add-text-btn');
  if (addBtn) addBtn.addEventListener('click', addCustomText);
});


// =================================================================================

// =================================================================================


// =================================================================================
