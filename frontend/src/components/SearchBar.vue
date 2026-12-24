<script setup>

const props = defineProps({
  fields: {
    type: Array,
    default: () => []
  },
  modelValue: {
    type: Object,
    default: () => ({})
  },
  showCompanyFilter: {
    type: Boolean,
    default: false
  },
  companies: {
    type: Array,
    default: ()=>[]
  },
  company: {
    type: String,
    default: 'hammasi'
  }
})

const emit = defineEmits([
    'update:modelValue',
    'update:company'
])

function updateFilter(key, value) {
  emit('update:modelValue', {
    ...(props.modelValue || {}),
    [key]:value
  })
}

</script>

<template>
  <div class="search-bar p-2">

    <!-- Company dropdown -->
    <div v-if="props.showCompanyFilter" class="dropdown">
      <p class="mb-0">
        Kompaniya
        <a
            class="btn dropdown-toggle hammasi-dropdown"
            href="#"
            role="button"
            data-bs-toggle="dropdown"
        >
          {{ props.company }}
        </a>

        <ul class="dropdown-menu">
          <li>
            <a
                class="dropdown-item"
                href="#"
                @click.prevent="emit('update:company', 'hammasi')"
            >
              hammasi
            </a>
          </li>

          <li v-for="item in props.companies" :key="item">
            <a
                class="dropdown-item"
                href="#"
                @click.prevent="emit('update:company', item)"
            >
              {{ item }}
            </a>
          </li>
        </ul>
      </p>
    </div>

    <!-- Search inputs -->
    <div class="search-inputs  ">
      <div
          v-for="field in fields"
          :key="field.key"
          class="search-field shadow bg-body rounded"
      >
        <i class="bi bi-search search-bi-icon"></i>

        <input
            class="search-input-item"
            :value="modelValue?.[field.key] || ''"
            @input="updateFilter(field.key, $event.target.value)"
            type="text"
            :placeholder="field.placeholder"
        />
      </div>
    </div>

  </div>
</template>

<style scoped>

.search-bar {

}
.search-inputs {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 28px;
  padding: 12px 0px;


}

.search-field {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 42px;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  background: white;
  padding: 10px 12px;
}

.search-input-item {
  border: none;

  color: #90A0B7;
}
.search-bi-icon{
  color: #C2CFE0;
}
.hammasi-dropdown {
  background: white;
  border: none;
  color: #109CF1;
}

</style>