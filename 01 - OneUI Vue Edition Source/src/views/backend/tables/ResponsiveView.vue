<script>
import axios from "axios";
import { RouterLink } from "vue-router";

export default {
  data() {
    return {
      examTitle: "",
      nombre_qsts: 0,
      date_heure_debut: "",
      date_heure_fin: "",
      showSuccessModal: false,
      addedQuestions: [],
      createdExams: [],

      // NEW
      examMode: "random", // "random" | "manual"
      selectedQuestionIds: [],
    };
  },

  methods: {
    async fetchQuestions() {
      try {
        const response = await axios.get("http://localhost:3000/questions");
        this.addedQuestions = response.data;
      } catch (error) {
        console.error("Erreur lors de la récupération des questions:", error);
      }
    },

    async createExam() {
      if (this.addedQuestions.length === 0) {
        console.error("Aucune question disponible.");
        return;
      }

      let questionsToSend = [];

      // ✅ RANDOM MODE
      if (this.examMode === "random") {
        questionsToSend = this.shuffle([...this.addedQuestions]).slice(
          0,
          this.nombre_qsts,
        );
      }

      // ✅ MANUAL MODE
      if (this.examMode === "manual") {
        if (this.selectedQuestionIds.length === 0) {
          alert("Veuillez sélectionner au moins une question.");
          return;
        }

        questionsToSend = this.addedQuestions.filter((q) =>
          this.selectedQuestionIds.includes(q.id),
        );
      }

      try {
        const response = await axios.post("http://localhost:3000/exams", {
          titre: this.examTitle,
          nombre_qsts: questionsToSend.length,
          questions: questionsToSend,
          date_heure_debut: this.date_heure_debut,
          date_heure_fin: this.date_heure_fin,
        });

        this.showSuccessModal = true;

        // RESET FORM
        this.examTitle = "";
        this.nombre_qsts = 0;
        this.date_heure_debut = "";
        this.date_heure_fin = "";
        this.examMode = "random";
        this.selectedQuestionIds = [];

        await this.fetchCreatedExams();
      } catch (error) {
        console.error("Erreur lors de la création de l'examen:", error);
      }
    },

    shuffle(array) {
      let currentIndex = array.length;
      while (currentIndex !== 0) {
        const randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;
        [array[currentIndex], array[randomIndex]] = [
          array[randomIndex],
          array[currentIndex],
        ];
      }
      return array;
    },

    async fetchCreatedExams() {
      try {
        const response = await axios.get("http://localhost:3000/exams");
        this.createdExams = response.data;
      } catch (error) {
        console.error("Erreur lors de la récupération des examens:", error);
      }
    },
  },

  created() {
    this.fetchQuestions();
    this.fetchCreatedExams();
  },
};
</script>

<template>
  <div class="content">
    <BaseBlock title="AJOUTER UN NOUVEAU EXAMEN">
      <form @submit.prevent="createExam">
        <div class="mb-4">
          <label class="form-label">Titre de l'examen</label>
          <input v-model="examTitle" class="form-control" />
        </div>

        <div class="mb-4">
          <label class="form-label">Mode de sélection des questions</label>

          <div class="form-check">
            <input
              class="form-check-input"
              type="radio"
              value="random"
              v-model="examMode"
            />
            <label class="form-check-label"> Sélection aléatoire </label>
          </div>

          <div class="form-check mt-2">
            <input
              class="form-check-input"
              type="radio"
              value="manual"
              v-model="examMode"
            />
            <label class="form-check-label"> Sélection manuelle </label>
          </div>
        </div>

        <!-- RANDOM -->
        <div v-if="examMode === 'random'" class="mb-4">
          <label class="form-label">Nombre de questions</label>
          <input type="number" v-model="nombre_qsts" class="form-control" />
        </div>

        <!-- MANUAL -->
        <div v-if="examMode === 'manual'" class="mb-4">
          <label class="form-label mb-2"> Choisissez les questions </label>

          <div
            v-for="question in addedQuestions"
            :key="question.id"
            class="form-check mb-2"
          >
            <input
              class="form-check-input"
              type="checkbox"
              :value="question.id"
              v-model="selectedQuestionIds"
            />
            <label class="form-check-label">
              {{ question.texte_question }}
            </label>
          </div>
        </div>

        <div class="mb-4">
          <label class="form-label">Date et heure de début</label>
          <input
            type="datetime-local"
            v-model="date_heure_debut"
            class="form-control"
          />
        </div>

        <div class="mb-4">
          <label class="form-label">Date et heure de fin</label>
          <input
            type="datetime-local"
            v-model="date_heure_fin"
            class="form-control"
          />
        </div>

        <button class="btn btn-success mt-3">Créer l'examen</button>
      </form>

      <hr class="my-5" />

      <h3>Examens créés</h3>

      <div v-if="createdExams.length === 0" class="text-muted">
        Aucun examen créé pour le moment.
      </div>

      <div
        v-for="examen in createdExams"
        :key="examen.examen_id"
        class="border rounded p-3 mb-3"
      >
        <h5>{{ examen.titre }}</h5>
        <p class="text-muted">
          {{ examen.nombre_qsts }} questions<br />
          Début : {{ examen.date_heure_debut }}<br />
          Fin : {{ examen.date_heure_fin }}
        </p>

        <router-link
          class="btn btn-sm btn-primary"
          :to="{
            name: 'backend-elearning-course',
            params: { id: examen.examen_id },
          }"
        >
          Voir l’examen
        </router-link>
      </div>
    </BaseBlock>
  </div>

  <!-- Success Modal -->
  <div
    class="modal fade show"
    tabindex="-1"
    role="dialog"
    v-if="showSuccessModal"
    style="display: block; background: rgba(0, 0, 0, 0.5)"
  >
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title text-success">✅ Succès</h5>
          <button
            type="button"
            class="btn-close"
            @click="showSuccessModal = false"
          ></button>
        </div>

        <div class="modal-body">
          <p class="mb-0">Examen créé avec succès !</p>
        </div>

        <div class="modal-footer">
          <button class="btn btn-success" @click="showSuccessModal = false">
            OK
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
