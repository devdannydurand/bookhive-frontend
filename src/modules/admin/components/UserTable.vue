<script setup lang="ts">
import type { User } from '../../layout/interfaces/user.ts';

/**
 * Table component for displaying a list of users and their roles.
 * Provides an action to view books currently loaned to a specific user.
 * * Props:
 * - users: Array of User objects to be rendered.
 * Emits:
 * - viewLoans: Triggered when the admin wants to see the books of a user.
 */

defineProps<{ users: User[] }>();
const emit = defineEmits(['viewLoans']);
</script>

<template>
  <div class="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
    <table class="w-full text-left border-collapse">
      <thead class="bg-black text-[#E3A018]">
        <tr>
          <th class="p-4">ID</th>
          <th class="p-4">Name</th>
          <th class="p-4">Role</th>
          <th class="p-4 text-center">Activity</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in users" :key="user.id" class="border-b hover:bg-gray-50 transition-colors">
          <td class="p-4 text-gray-400">#{{ user.id }}</td>
          
          <td class="p-4 font-bold">{{ user.name }}</td>
          
          <td class="p-4 text-sm uppercase tracking-wider text-gray-600">
            {{ user.role }}
          </td>
          
          <td class="p-4 text-center">
            <button @click="emit('viewLoans', user)" 
                    class="bg-yellow-100 text-gray-700 px-4 py-2 rounded-lg font-bold border border-yellow-200 hover:bg-[#E3A018] hover:text-black transition-all">
                View Loans
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>