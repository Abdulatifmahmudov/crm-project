<script setup>
import { reactive } from "vue"
import { companies } from "../composables/companies.js"

const props = defineProps({ row: { type: Object, required: true } })
const emit = defineEmits(["save", "close"])

const form = reactive({ name: props.row.name, email: props.row.email })
if (props.row.company) form.company = props.row.company['@id']
</script>

<template>
  <div class="modal d-block" tabindex="-1" @click.self="emit('close')">
    <div class="modal-dialog modal-dialog-centered">
      <form class="modal-content" @submit.prevent="emit('save', { ...form })">
        <div class="modal-header">
          <h5 class="modal-title">Tahrirlash</h5>
          <button type="button" class="btn-close" @click="emit('close')"></button>
        </div>
        <div class="modal-body">
          <label class="form-label">Ism</label>
          <input v-model.trim="form.name" class="form-control mb-3" required>
          <label class="form-label">Email</label>
          <input v-model.trim="form.email" type="email" class="form-control mb-3" required>
          <template v-if="row.company">
            <label class="form-label">Kompaniya</label>
            <select v-model="form.company" class="form-select" required>
              <option v-for="c in companies" :key="c.id" :value="c['@id']">{{ c.name }}</option>
            </select>
          </template>
        </div>
        <div class="modal-footer">
          <button type="submit" class="btn btn-primary">Saqlash</button>
        </div>
      </form>
    </div>
  </div>
  <div class="modal-backdrop show"></div>
</template>