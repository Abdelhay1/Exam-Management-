<script>
import axios from "axios";

export default {
  data() {
    return {
      examenId: null,
      examen: null,
      questions: [],
      loading: true,
      selectedChoices: {},
    };
  },

  mounted() {
    this.examenId = this.$route.params.id;
    this.fetchExamen();
  },

  methods: {
    async fetchExamen() {
      try {
        const examRes = await axios.get(
          `http://localhost:3000/exams/${this.examenId}`,
        );
        this.examen = examRes.data;
      } catch (error) {
        console.error("Erreur chargement examen :", error);
      } finally {
        this.loading = false;
      }
    },
    selectChoice(questionId, choiceId) {
      this.selectedChoices[questionId] = choiceId;
    },

    formatDate(date) {
      return new Date(date).toLocaleString();
    },

    isImage(text) {
      return /\.(jpg|jpeg|png|gif|webp)$/i.test(text);
    },
  },
};
</script>

<template>
  <BaseBackground
    image="/assets/media/various/promo-code.png"
    inner-class="bg-primary-dark-op"
  >
    <div class="content content-full text-center py-7 pb-5">
      <h1 class="h2 text-white mb-2">Les questions de l'examen</h1>
    </div>
  </BaseBackground>

  <div class="content content-boxed">
    <BaseBlock>
      <div v-if="loading">Chargement en cours...</div>

      <div v-else-if="!examen">Aucun examen trouvé pour cet ID.</div>

      <div v-else>
        <h1>{{ examen.titre }}</h1>
        <p>{{ examen.nombre_qsts }} questions</p>
        <p>Date de début : {{ formatDate(examen.date_heure_debut) }}</p>
        <p>Date de fin : {{ formatDate(examen.date_heure_fin) }}</p>

        <h2 class="mt-4">Questions de l'examen</h2>

        <ul>
          <li v-for="(question, qIndex) in examen.questions" :key="qIndex">
            <strong>{{ question.texte_question }}</strong>

            <ul v-if="question.type_question === 'choice'" class="choices-grid">
              <li
                v-for="(choice, cIndex) in question.choices"
                :key="cIndex"
                class="choice-item"
                :class="{
                  selected: selectedChoices[question.id] === choice.id,
                  correct: choice.status === 'active',
                }"
                @click="selectChoice(question.id, choice.id)"
              >
                <img
                  v-if="isImage(choice.text)"
                  :src="`http://localhost:3000/images/${choice.text}`"
                  class="choice-image"
                  alt="Choix image"
                />

                <span v-else>
                  {{ choice.text }}
                </span>

                <span
                  v-if="choice.status === 'active'"
                  class="badge bg-success mt-2"
                >
                </span>
              </li>
            </ul>

            <p v-else class="text-muted mt-2">
              (Question type texte – réponse libre)
            </p>
          </li>
        </ul>
      </div>
    </BaseBlock>
  </div>
</template>
<style scoped>
.choices-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 12px;
  margin-top: 10px;
  list-style: none;
  padding: 0;
  color: #333;
}

.choice-item {
  cursor: pointer;
  text-align: center;
  padding: 10px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  background: #f9fafb;
  transition: all 0.2s ease;
}

.choice-item:hover {
  border-color: #3b82f6;
}

.choice-item.selected {
  border-color: #2563eb;
  background: #eff6ff;
}

.choice-item.correct {
  border-color: #16a34a;
  background: #ecfdf5;
}

.choice-image {
  max-width: 100%;
  height: auto;
  border-radius: 6px;
}
</style>
<!-- <template>
<div class="content content-boxed" v-if="examen">
  <div class="row">
    <div class="col-xl-8">
      <BaseBlock content-class="fs-sm">
        <div
          v-for="(question, qIndex) in examen.questions"
          :key="question.id"
          class="mb-4"
        >
          <p class="fw-bold mb-2">
            {{ qIndex + 1 }}. {{ question.texte_question }}
          </p>

          <ul class="list-unstyled ms-3">
            <li
              v-for="choice in question.choices"
              :key="choice.id"
              class="mb-1"
            >
              <span
                :class="{
                  'text-success fw-semibold': choice.status === 'active',
                  'text-muted': choice.status !== 'active'
                }"
              >
                • {{ choice.text }}
              </span>

              <span
                v-if="choice.status === 'active'"
                class="badge bg-success ms-2"
              >
                Correct answer
              </span>
            </li>
          </ul>
        </div>
      </BaseBlock>
    </div>

    <div class="col-xl-4">
      <BaseBlock title="About This Examen" header-class="text-center">
        <table class="table table-striped table-borderless fs-sm">
          <tbody>
            <tr>
              <td>
                <i class="fa fa-fw fa-book me-1"></i>
                {{ examen.nombre_qsts }} questions
              </td>
            </tr>
            <tr>
              <td>
                <i class="fa fa-fw fa-clock me-1"></i>
                {{ examen.date_heure_debut }} → {{ examen.date_heure_fin }}
              </td>
            </tr>
          </tbody>
        </table>
      </BaseBlock>
    </div>
  </div>
</div>

</template>
<script setup>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import axios from "axios";

const route = useRoute();
const examenId = route.params.id;

const examen = ref(null);

async function loadExamen() {
  try {
    const response = await axios.get(
      `http://localhost:3000/exams/${examenId}`
    );
    examen.value = response.data;
  } catch (error) {
    console.error("Erreur lors du chargement de l'examen :", error);
  }
}

onMounted(loadExamen);
</script>
 -->
