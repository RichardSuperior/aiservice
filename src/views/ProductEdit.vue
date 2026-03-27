<template>
  <div class="product-edit">
    <el-card>
      <template #header>
        <span>{{ isEdit ? '编辑服务' : '添加服务' }}</span>
      </template>

      <el-form 
        :model="form" 
        :rules="rules" 
        ref="formRef" 
        label-width="100px"
        style="max-width: 800px;"
      >
        <el-form-item label="服务名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入服务名称" />
        </el-form-item>

        <el-form-item label="服务类型" prop="type">
          <el-radio-group v-model="form.type">
            <el-radio-button :label="1">安装服务</el-radio-button>
            <el-radio-button :label="2">教学服务</el-radio-button>
            <el-radio-button :label="3">定制服务</el-radio-button>
          </el-radio-group>
        </el-form-item>

        <el-form-item label="价格" prop="price">
          <el-input-number v-model="form.price" :min="0" :precision="2" />
        </el-form-item>

        <el-form-item label="图片" prop="imageUrl">
          <el-input v-model="form.imageUrl" placeholder="请输入图片链接">
            <template #append>
             <!--  <el-button @click="form.imageUrl = 'https://via.placeholder.com/400x300?text=AI服务'">
                默认图
              </el-button> -->
              <el-upload
                class="upload-btn"
                action=""
                :auto-upload="false"
                :on-change="handleImageUpload"
                :show-file-list="false"
                accept="image/*"
              >
                <el-button type="primary">点击上传</el-button>
              </el-upload>
            </template>
          </el-input>
          <el-image 
            v-if="form.imageUrl" 
            :src="form.imageUrl" 
            style="width: 200px; height: 150px; margin-top: 10px;" 
            fit="cover"
          />
        </el-form-item>

        <el-form-item label="排序" prop="sortOrder">
          <el-input-number v-model="form.sortOrder" :min="0" />
        </el-form-item>

        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="form.status">
            <el-radio-button :label="1">上架</el-radio-button>
            <el-radio-button :label="0">下架</el-radio-button>
          </el-radio-group>
        </el-form-item>

        <el-form-item label="服务描述" prop="description">
          <el-input 
            v-model="form.description" 
            type="textarea" 
            :rows="10"
            placeholder="请输入服务描述，支持HTML标签"
          />
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="handleSubmit" :loading="submitting">
            {{ isEdit ? '保存修改' : '立即创建' }}
          </el-button>
          <el-button @click="$router.back()">返回</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { getProductDetail, addProduct, updateProduct } from '../api/product'
import { uploadFile } from '../api/upload'

const route = useRoute()
const router = useRouter()

const formRef = ref(null)
const submitting = ref(false)

const isEdit = computed(() => !!route.params.id)

const form = ref({
  name: '',
  type: 1,
  price: 0,
  imageUrl: '',
  sortOrder: 0,
  status: 1,
  description: ''
})

const rules = {
  name: [
    { required: true, message: '请输入服务名称', trigger: 'blur' },
    { min: 2, max: 100, message: '长度在2-100个字符', trigger: 'blur' }
  ],
  type: [
    { required: true, message: '请选择服务类型', trigger: 'change' }
  ],
  price: [
    { required: true, message: '请输入价格', trigger: 'blur' }
  ]
}

const fetchDetail = async () => {
  if (!isEdit.value) return
  try {
    const res = await getProductDetail(route.params.id)
    form.value = res
  } catch (error) {
    console.error('获取服务详情失败:', error)
  }
}

const handleImageUpload = async (file) => {
  try {
    const res = await uploadFile(file.raw)
    form.value.imageUrl = res
    ElMessage.success('上传成功')
  } catch (error) {
    console.error('上传失败:', error)
    ElMessage.error('上传失败，请重试')
  }
}

const handleSubmit = async () => {
  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) return

  submitting.value = true
  try {
    if (isEdit.value) {
      await updateProduct({ ...form.value, id: route.params.id })
      ElMessage.success('修改成功')
    } else {
      await addProduct(form.value)
      ElMessage.success('创建成功')
    }
    router.push('/products')
  } catch (error) {
    console.error('提交失败:', error)
  } finally {
    submitting.value = false
  }
}

onMounted(() => {
  fetchDetail()
})
</script>

<style scoped>
.product-edit {
  max-width: 1000px;
  margin: 0 auto;
}
</style>
