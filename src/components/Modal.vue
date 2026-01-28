<script setup>
const props = defineProps({
  title: {
    type: String,
    required: false,
    default: "",
  },
});

const emit = defineEmits(["close"]);
</script>

<template>
  <div class="modal-backdrop" @click.self="emit('close')">
    <div class="modal">
      <header class="modal-header" v-if="props.title">
        <h3 class="modal-title">{{ props.title }}</h3>
        <button class="btn btn-ghost btn-sm" @click="emit('close')">
          ✕
        </button>
      </header>

      <section>
        <slot />
      </section>

      <footer class="modal-footer">
        <slot name="footer" />
      </footer>
    </div>
  </div>
</template>
