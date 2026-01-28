<script setup>
const props = defineProps({
  label: String,
  modelValue: [String, Number],
  placeholder: String,
  type: {
    type: String,
    default: "text",
  },
  error: {
    type: String,
    default: "",
  },
});

const emit = defineEmits(["update:modelValue"]);
</script>

<template>
  <div>
    <div class="field-label">{{ label }}</div>
    <input
      :type="type"
      class="input"
      :class="{ 'input-error': error }"
      :placeholder="placeholder"
      :value="modelValue"
      @input="emit('update:modelValue', $event.target.value)"
    />
    <p v-if="error" class="error-text">{{ error }}</p>
  </div>
</template>
