<script setup>
const props = defineProps({
  employees: {
    type: Array,
    default: () => [],
  },
});

const emit = defineEmits(["edit"]);
</script>

<template>
  <div class="table-wrapper" v-if="employees.length">
    <table class="table">
      <thead>
        <tr>
          <th>Имя</th>
          <th>Фамилия</th>
          <th>Стаж (лет)</th>
          <th>Возраст</th>
          <th>Адрес</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="e in employees" :key="e.id">
          <td>{{ e.firstName }}</td>
          <td>{{ e.lastName }}</td>
          <td>{{ e.experience }}</td>
          <td>{{ e.age }}</td>
          <td>{{ e.address }}</td>
          <td>
            <button class="btn btn-ghost btn-sm" @click="emit('edit', e)">
              Редактировать
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>

  <p v-else style="color: #6b7280; font-size: 14px; margin-top: 12px;">
    Пока нет ни одного сотрудника. Нажмите «Добавить сотрудника».
  </p>
</template>
