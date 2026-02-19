// yoga.js - Version améliorée et plus flexible
document.addEventListener("DOMContentLoaded", () => {
  // Éléments DOM
  const appContainer = document.getElementById("app-container");
  const addPoseModal = document.getElementById("add-pose-modal");
  const closeModalBtn = document.querySelector(".close-modal");
  const addPoseBtn = document.getElementById("add-pose-btn");
  const footerTotalTime = document.getElementById("total-time");
  const footerPoseCount = document.getElementById("pose-count");

  // ###################################
  // TABLEAU DE STOCKAGE DE NOS EXERCICES
  // ###################################
  const defaultPoses = [
    { id: 0, name: "Posture de l'enfant", pic: 0, min: 2 },
    { id: 1, name: "Chien tête en bas", pic: 1, min: 2 },
    { id: 2, name: "Posture du guerrier", pic: 2, min: 3 },
    { id: 3, name: "Posture de l'arbre", pic: 3, min: 2 },
    { id: 4, name: "Posture du lotus", pic: 4, min: 3 },
    { id: 5, name: "Torsion assise", pic: 5, min: 2 },
    { id: 6, name: "Posture du cobra", pic: 6, min: 2 },
    { id: 7, name: "Flexion avant", pic: 7, min: 2 },
    { id: 8, name: "Pont", pic: 8, min: 2 },
    { id: 9, name: "Savasana", pic: 9, min: 3 },
  ];

  let posesArray = [];
  let currentPoseIndex = 0;
  let timer = null;
  let totalTime = 0;

  // Initialisation
  (() => {
    if (localStorage.getItem("yogaPoses")) {
      try {
        posesArray = JSON.parse(localStorage.getItem("yogaPoses"));
        updateFooterStats();
      } catch (e) {
        console.error("Erreur lors du chargement des poses:", e);
        posesArray = [...defaultPoses];
      }
    } else {
      posesArray = [...defaultPoses];
      saveToStorage();
      updateFooterStats();
    }
  })();

  // ###################################
  // FONCTIONS UTILITAIRES
  // ###################################
  const utils = {
    // Afficher une page
    renderPage: function (title, content, buttons = null) {
      document.querySelector(".app-header h1").innerHTML = title;
      appContainer.innerHTML = content;

      if (buttons) {
        appContainer.insertAdjacentHTML("beforeend", buttons);
      }

      updateFooterStats();
    },

    // Calculer le temps total
    calculateTotalTime: function () {
      totalTime = posesArray.reduce((sum, pose) => sum + pose.min, 0);
      return totalTime;
    },

    // Mettre à jour les statistiques du footer
    updateFooterStats: function () {
      const total = utils.calculateTotalTime();
      footerTotalTime.textContent = `Total: ${total} min`;
      footerPoseCount.textContent = `${posesArray.length} poses`;
    },

    // Gérer les événements des inputs de temps
    bindTimeInputs: function () {
      document.querySelectorAll(".time-input input").forEach((input) => {
        input.addEventListener("change", (e) => {
          const poseId = parseInt(e.target.dataset.id);
          const newTime = parseInt(e.target.value) || 1;

          posesArray = posesArray.map((pose) => {
            if (pose.id === poseId) {
              return { ...pose, min: newTime };
            }
            return pose;
          });

          saveToStorage();
          utils.updateFooterStats();
        });
      });
    },

    // Gérer les flèches de réorganisation
    bindArrowButtons: function () {
      document.querySelectorAll(".arrow-up, .arrow-down").forEach((arrow) => {
        arrow.addEventListener("click", (e) => {
          const poseId = parseInt(e.target.dataset.id);
          const direction = e.target.classList.contains("arrow-up") ? -1 : 1;

          const currentIndex = posesArray.findIndex((p) => p.id === poseId);
          const newIndex = currentIndex + direction;

          if (newIndex >= 0 && newIndex < posesArray.length) {
            [posesArray[currentIndex], posesArray[newIndex]] = [
              posesArray[newIndex],
              posesArray[currentIndex],
            ];

            saveToStorage();
            pages.showLobby();
          }
        });
      });
    },

    // Gérer les boutons de suppression
    bindDeleteButtons: function () {
      document.querySelectorAll(".delete-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const poseId = parseInt(e.target.dataset.id);

          if (posesArray.length > 1) {
            posesArray = posesArray.filter((pose) => pose.id !== poseId);
            saveToStorage();
            pages.showLobby();
          } else {
            alert("Vous devez avoir au moins une pose dans votre routine !");
          }
        });
      });
    },

    // Réinitialiser à la configuration par défaut
    resetToDefault: function () {
      if (
        confirm("Êtes-vous sûr de vouloir réinitialiser toutes vos poses ?")
      ) {
        posesArray = [...defaultPoses];
        saveToStorage();
        pages.showLobby();
      }
    },

    // Gérer la modal d'ajout de pose
    showAddPoseModal: function () {
      addPoseModal.classList.add("active");
    },

    hideAddPoseModal: function () {
      addPoseModal.classList.remove("active");
    },

    // Ajouter une nouvelle pose
    addNewPose: function () {
      const nameInput = document.getElementById("pose-name");
      const durationInput = document.getElementById("pose-duration");
      const imageInput = document.getElementById("pose-image");

      const name = nameInput.value.trim() || `Pose ${posesArray.length + 1}`;
      const duration = parseInt(durationInput.value) || 2;
      const image = parseInt(imageInput.value) || 0;

      if (duration < 1 || duration > 30) {
        alert("La durée doit être entre 1 et 30 minutes");
        return;
      }

      if (image < 0 || image > 9) {
        alert("Le numéro d'image doit être entre 0 et 9");
        return;
      }

      const newPose = {
        id: Date.now(), // ID unique
        name: name,
        pic: image,
        min: duration,
      };

      posesArray.push(newPose);
      saveToStorage();
      pages.showLobby();
      this.hideAddPoseModal();

      // Réinitialiser les champs du formulaire
      nameInput.value = "";
      durationInput.value = "2";
      imageInput.value = "0";
    },
  };

  // Sauvegarder dans le localStorage
  function saveToStorage() {
    localStorage.setItem("yogaPoses", JSON.stringify(posesArray));
    utils.updateFooterStats();
  }

  // Mettre à jour les statistiques du footer (alias)
  function updateFooterStats() {
    utils.updateFooterStats();
  }

  // ###################################
  // OBJET PAGES
  // ###################################
  const pages = {
    // Page d'accueil - Liste des poses
    showLobby: function () {
      const posesHTML = posesArray
        .map(
          (pose, index) => `
                <div class="pose-card">
                    <div class="pose-card-header">
                        <h4>${pose.name}</h4>
                        <div class="time-input">
                            <input type="number" 
                                   data-id="${pose.id}"
                                   min="1" 
                                   max="30" 
                                   value="${pose.min}">
                            <span>min</span>
                        </div>
                    </div>
                    <img src="./image/${pose.pic}.png" 
                         alt="${pose.name}" 
                         class="pose-image">
                    <div class="pose-actions">
                        <div class="move-buttons">
                            ${
                              index > 0
                                ? `<button class="action-btn arrow-up" data-id="${pose.id}">
                                    <i class="fas fa-arrow-up"></i>
                                </button>`
                                : '<div style="width: 40px;"></div>'
                            }
                            ${
                              index < posesArray.length - 1
                                ? `<button class="action-btn arrow-down" data-id="${pose.id}">
                                    <i class="fas fa-arrow-down"></i>
                                </button>`
                                : '<div style="width: 40px;"></div>'
                            }
                        </div>
                        <button class="action-btn delete delete-btn" data-id="${
                          pose.id
                        }">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `
        )
        .join("");

      const controlsHTML = `
                <div class="controls-header">
                    <button class="add-pose-btn" id="show-add-pose-modal">
                        <i class="fas fa-plus"></i> Ajouter une pose
                    </button>
                    <button class="reset-btn" id="reset-poses">
                        <i class="fas fa-undo"></i> Réinitialiser
                    </button>
                </div>
                <div class="poses-grid" id="poses-grid">
                    ${posesHTML}
                </div>
                <div class="timer-controls">
                    <button class="btn btn-primary btn-lg" id="start-routine">
                        <i class="fas fa-play-circle"></i> Démarrer la routine (${utils.calculateTotalTime()} min)
                    </button>
                </div>
            `;

      utils.renderPage(
        '<i class="fas fa-cog"></i> Configurez votre routine',
        controlsHTML
      );

      // Lier les événements
      utils.bindTimeInputs();
      utils.bindArrowButtons();
      utils.bindDeleteButtons();

      document
        .getElementById("show-add-pose-modal")
        .addEventListener("click", () => {
          utils.showAddPoseModal();
        });

      document.getElementById("reset-poses").addEventListener("click", () => {
        utils.resetToDefault();
      });

      document.getElementById("start-routine").addEventListener("click", () => {
        this.showTimer();
      });
    },

    // Page du timer
    showTimer: function () {
      currentPoseIndex = 0;
      const currentPose = posesArray[currentPoseIndex];

      const timerHTML = `
                <div class="timer-container">
                    <div class="current-pose">
                        ${currentPose.name}
                    </div>
                    <div class="pose-preview">
                        <img src="./image/${currentPose.pic}.png" alt="${
        currentPose.name
      }">
                    </div>
                    <div class="timer-display" id="timer-display">
                        ${currentPose.min}:00
                    </div>
                    <div class="progress-indicator">
                        <div>Pose ${currentPoseIndex + 1} sur ${
        posesArray.length
      }</div>
                        <div class="progress-bar">
                            <div class="progress-fill" id="progress-fill" 
                                 style="width: ${
                                   (currentPoseIndex / posesArray.length) * 100
                                 }%">
                            </div>
                        </div>
                    </div>
                    <div class="timer-controls">
                        <button class="btn btn-outline" id="pause-timer">
                            <i class="fas fa-pause"></i> Pause
                        </button>
                        <button class="btn btn-danger" id="stop-timer">
                            <i class="fas fa-stop"></i> Arrêter
                        </button>
                    </div>
                </div>
            `;

      utils.renderPage(
        '<i class="fas fa-clock"></i> Routine en cours',
        timerHTML
      );

      // Démarrer le timer
      this.startTimer();

      // Événements des contrôles
      document.getElementById("pause-timer").addEventListener("click", () => {
        this.togglePause();
      });

      document.getElementById("stop-timer").addEventListener("click", () => {
        if (confirm("Arrêter la routine en cours ?")) {
          clearInterval(timer);
          this.showLobby();
        }
      });
    },

    // Démarrer le timer
    startTimer: function () {
      let minutes = posesArray[currentPoseIndex].min - 1;
      let seconds = 59;
      let isPaused = false;

      timer = setInterval(() => {
        if (!isPaused) {
          if (minutes === 0 && seconds === 0) {
            // Passer à la pose suivante
            currentPoseIndex++;

            if (currentPoseIndex < posesArray.length) {
              minutes = posesArray[currentPoseIndex].min - 1;
              seconds = 59;

              // Mettre à jour l'affichage
              document.querySelector(".current-pose").textContent =
                posesArray[currentPoseIndex].name;
              document.querySelector(
                ".pose-preview img"
              ).src = `./image/${posesArray[currentPoseIndex].pic}.png`;

              // Mettre à jour la barre de progression
              const progress = (currentPoseIndex / posesArray.length) * 100;
              document.getElementById(
                "progress-fill"
              ).style.width = `${progress}%`;

              // Mettre à jour le compteur de poses
              document.querySelector(
                ".progress-indicator div:first-child"
              ).textContent = `Pose ${currentPoseIndex + 1} sur ${
                posesArray.length
              }`;
            } else {
              // Routine terminée
              clearInterval(timer);
              this.showFinish();
              return;
            }
          } else if (seconds === 0) {
            minutes--;
            seconds = 59;
          } else {
            seconds--;
          }

          // Formater et afficher le temps
          const displaySeconds = seconds < 10 ? "0" + seconds : seconds;
          const displayMinutes = minutes < 10 ? "0" + minutes : minutes;
          document.getElementById(
            "timer-display"
          ).textContent = `${displayMinutes}:${displaySeconds}`;
        }
      }, 1000);

      // Mettre à jour le bouton pause
      document.getElementById("pause-timer").innerHTML =
        '<i class="fas fa-pause"></i> Pause';
      document.getElementById("pause-timer").onclick = () => {
        isPaused = !isPaused;
        document.getElementById("pause-timer").innerHTML = isPaused
          ? '<i class="fas fa-play"></i> Reprendre'
          : '<i class="fas fa-pause"></i> Pause';
      };
    },

    // Basculer pause/reprendre
    togglePause: function () {
      // Géré dans startTimer
    },

    // Page de fin
    showFinish: function () {
      const finishHTML = `
                <div class="finish-container">
                    <div class="finish-icon">
                        <i class="fas fa-check-circle"></i>
                    </div>
                    <h2 class="finish-message">Routine terminée !</h2>
                    <p class="finish-subtitle">Vous avez complété ${
                      posesArray.length
                    } poses en ${utils.calculateTotalTime()} minutes</p>
                    
                    <div class="stats">
                        <div class="stat-item">
                            <div class="stat-value">${posesArray.length}</div>
                            <div class="stat-label">Poses</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-value">${utils.calculateTotalTime()}</div>
                            <div class="stat-label">Minutes</div>
                        </div>
                    </div>
                    
                    <div class="finish-actions">
                        <button class="btn btn-primary" id="restart-routine">
                            <i class="fas fa-redo"></i> Recommencer
                        </button>
                        <button class="btn btn-outline" id="back-to-lobby">
                            <i class="fas fa-edit"></i> Modifier la routine
                        </button>
                    </div>
                </div>
            `;

      utils.renderPage(
        '<i class="fas fa-trophy"></i> Routine complétée',
        finishHTML
      );

      document
        .getElementById("restart-routine")
        .addEventListener("click", () => {
          this.showTimer();
        });

      document.getElementById("back-to-lobby").addEventListener("click", () => {
        this.showLobby();
      });
    },
  };

  // ###################################
  // INITIALISATION
  // ###################################

  // Événements de la modal
  closeModalBtn.addEventListener("click", () => {
    utils.hideAddPoseModal();
  });

  addPoseBtn.addEventListener("click", () => {
    utils.addNewPose();
  });

  // Fermer la modal en cliquant à l'extérieur
  addPoseModal.addEventListener("click", (e) => {
    if (e.target === addPoseModal) {
      utils.hideAddPoseModal();
    }
  });

  // Fermer avec la touche Échap
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && addPoseModal.classList.contains("active")) {
      utils.hideAddPoseModal();
    }
  });

  // Démarrer l'application
  pages.showLobby();
});
