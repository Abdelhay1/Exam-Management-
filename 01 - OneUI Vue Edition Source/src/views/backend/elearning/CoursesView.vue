<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";

const createdExams = ref([]);

function calculateDuration(start, end) {
  const startDate = new Date(start);
  const endDate = new Date(end);
  const diff = endDate - startDate;

  const h = Math.floor(diff / (1000 * 60 * 60));
  const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  return `${h} h ${m} min`;
}

function formatDate(date) {
  return new Date(date).toLocaleDateString();
}

async function fetchCreatedExams() {
  try {
    const res = await axios.get("http://localhost:3000/exams");
    createdExams.value = res.data;
  } catch (err) {
    console.error(err);
  }
}

onMounted(fetchCreatedExams);
</script>

<template>
  <BaseBackground
    image="/assets/media/various/promo-code.png"
    inner-class="bg-primary-dark-op"
  >
    <div class="content content-full text-center py-7 pb-5">
      <h1 class="h2 text-white mb-2">Examens</h1>
    </div>
  </BaseBackground>

  <div class="content content-boxed">
    <div class="row items-push py-4">
      <div
        v-for="examen in createdExams"
        :key="examen.examen_id"
        class="col-md-6 col-lg-4 col-xl-3"
      >
        <RouterLink
          :to="{
            name: 'backend-elearning-course',
            params: { id: examen.examen_id },
          }"
          custom
          v-slot="{ href, navigate }"
        >
          <BaseBlock
            tag="a"
            :href="href"
            @click="navigate"
            class="h-100 mb-0"
            link-pop
          >
            <template #content>
              <div class="block-content text-center bg-amethyst">
                <div class="fs-sm text-white-75">
                  {{ examen.nombre_qsts }} questions •
                  {{ calculateDuration(examen.date_heure_debut, examen.date_heure_fin) }}
                </div>
              </div>
              <div class="block-content">
                <h4 class="h5 mb-1">{{ examen.titre }}</h4>
                <div class="fs-sm text-muted">
                  {{ formatDate(examen.date_heure_debut) }}
                </div>
              </div>
            </template>
          </BaseBlock>
        </RouterLink>
      </div>
    </div>
  </div>
</template>
