<script setup>
import { reactive, watch } from "vue";
import UiInput from "./UiInput.vue";

const props = defineProps({
  initialData: {
    type: Object,
    default: null,
  },
});

const emit = defineEmits(["submit", "cancel"]);

const form = reactive({
  firstName: "",
  lastName: "",
  experience: "",
  age: "",
  address: "",
});

const errors = reactive({
  firstName: "",
  lastName: "",
  experience: "",
  age: "",
  address: "",
});

watch(
  () => props.initialData,
  (val) => {
    if (val) {
      form.firstName = val.firstName ?? "";
      form.lastName = val.lastName ?? "";
      form.experience = val.experience?.toString() ?? "";
      form.age = val.age?.toString() ?? "";
      form.address = val.address ?? "";
    } else {
      form.firstName = "";
      form.lastName = "";
      form.experience = "";
      form.age = "";
      form.address = "";
    }
    clearErrors();
  },
  { immediate: true }
);

function clearErrors() {
  Object.keys(errors).forEach((k) => (errors[k] = ""));
}

function validate() {
  clearErrors();
  let ok = true;

  if (!form.firstName.trim()) {
    errors.firstName = "Имя обязательно";
    ok = false;
  }
  if (!form.lastName.trim()) {
    errors.lastName = "Фамилия обязательна";
    ok = false;
  }

  const exp = Number(form.experience);
  if (Number.isNaN(exp)) {
    errors.experience = "Стаж должен быть числом";
    ok = false;
  } else if (exp < 0) {
    errors.experience = "Стаж не может быть отрицательным";
    ok = false;
  } else if (exp > 60) {
    errors.experience = "Слишком большой стаж";
    ok = false;
  }

  const age = Number(form.age);
  if (Number.isNaN(age)) {
    errors.age = "Возраст должен быть числом";
    ok = false;
  } else if (age < 16) {
    errors.age = "Минимальный возраст 16";
    ok = false;
  } else if (age > 80) {
    errors.age = "Слишком большой возраст";
    ok = false;
  }

  if (!form.address.trim()) {
    errors.address = "Адрес обязателен";
    ok = false;
  }

  return ok;
}

function onSubmit() {
  if (!validate()) return;
  emit("submit", {
    firstName: form.firstName,
    lastName: form.lastName,
    experience: Number(form.experience),
    age: Number(form.age),
    address: form.address,
  });
}
</script>

<template>
  <form @submit.prevent="onSubmit">
    <div class="form-grid">
      <UiInput
        label="Имя"
        v-model="form.firstName"
        :error="errors.firstName"
        placeholder="Иван"
      />
      <UiInput
        label="Фамилия"
        v-model="form.lastName"
        :error="errors.lastName"
        placeholder="Иванов"
      />
      <UiInput
        label="Стаж (лет)"
        v-model="form.experience"
        :error="errors.experience"
        type="number"
        placeholder="3"
      />
      <UiInput
        label="Возраст"
        v-model="form.age"
        :error="errors.age"
        type="number"
        placeholder="25"
      />
      <div class="form-row-full">
        <UiInput
          label="Адрес"
          v-model="form.address"
          :error="errors.address"
          placeholder="г. Алматы, ул. Абая, 10"
        />
      </div>
    </div>

    <div class="modal-footer" style="margin-top: 18px;">
      <button type="button" class="btn btn-ghost" @click="emit('cancel')">
        Отмена
      </button>
      <button type="submit" class="btn btn-primary">
        {{ initialData ? "Сохранить изменения" : "Добавить сотрудника" }}
      </button>
    </div>
  </form>
</template>
