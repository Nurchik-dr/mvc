<script setup>
import { computed, ref } from "vue";
import {
  employeeController,
  useEmployeesState,
} from "../controllers/employeeController";
import EmployeeTable from "../components/EmployeeTable.vue";
import Modal from "../components/Modal.vue";
import EmployeeForm from "../components/EmployeeForm.vue";

const store = useEmployeesState();
const employees = computed(() => store.employees);

const isModalOpen = ref(false);
const editingEmployee = ref(null);

function openCreate() {
  editingEmployee.value = null;
  isModalOpen.value = true;
}

function openEdit(emp) {
  editingEmployee.value = { ...emp };
  isModalOpen.value = true;
}

function closeModal() {
  isModalOpen.value = false;
}

function handleSubmit(data) {
  if (editingEmployee.value) {
    employeeController.updateEmployee(editingEmployee.value.id, data);
  } else {
    employeeController.addEmployee(data);
  }
  closeModal();
}
</script>

<template>
  <section>
    <div class="actions-bar">
      <h2>Список сотрудников</h2>
      <button class="btn btn-primary" @click="openCreate">
        + Добавить сотрудника
      </button>
    </div>

    <EmployeeTable :employees="employees" @edit="openEdit" />

    <Modal
      v-if="isModalOpen"
      :title="editingEmployee ? 'Редактирование сотрудника' : 'Новый сотрудник'"
      @close="closeModal"
    >
      <EmployeeForm
        :initialData="editingEmployee"
        @submit="handleSubmit"
        @cancel="closeModal"
      />
    </Modal>
  </section>
</template>
