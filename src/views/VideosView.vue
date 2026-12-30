<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import {
  videos as videoList,
  getYouTubeWatchUrl,
  getYouTubeEmbedUrl,
  getYouTubeThumbnailUrl
} from '../data/videos'

const { t, locale } = useI18n()

const searchQuery = ref('')
const currentPage = ref(1)
const itemsPerPage = 6
const activeVideoId = ref(null)

const getTitle = (video) => {
  return (locale.value === 'vi' && video.title_vi) ? video.title_vi : video.title
}

const getDescription = (video) => {
  return (locale.value === 'vi' && video.description_vi) ? video.description_vi : video.description
}

const sortedVideos = computed(() => {
  return [...videoList].sort((a, b) => {
    const dateA = a.publishedAt ? new Date(a.publishedAt).getTime() : 0
    const dateB = b.publishedAt ? new Date(b.publishedAt).getTime() : 0
    if (dateA !== dateB) return dateB - dateA
    return (b.id || 0) - (a.id || 0)
  })
})

const filteredVideos = computed(() => {
  if (!searchQuery.value.trim()) return sortedVideos.value

  const q = searchQuery.value.toLowerCase().trim()
  return sortedVideos.value.filter((v) => {
    const enMatch =
      (v.title || '').toLowerCase().includes(q) ||
      (v.description || '').toLowerCase().includes(q)
    const viMatch =
      (v.title_vi || '').toLowerCase().includes(q) ||
      (v.description_vi || '').toLowerCase().includes(q)
    const tagMatch = (v.tags || []).some((tag) => tag.toLowerCase().includes(q))
    return enMatch || viMatch || tagMatch
  })
})

const totalPages = computed(() => Math.ceil(filteredVideos.value.length / itemsPerPage))

const paginatedVideos = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  return filteredVideos.value.slice(start, start + itemsPerPage)
})

const playVideo = (id) => {
  activeVideoId.value = id
}

const prevPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--
    activeVideoId.value = null
  }
}

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++
    activeVideoId.value = null
  }
}
</script>

<template>
  <div>
    <!-- Header -->
    <section class="row" id="tmVideosHeader">
      <div class="col-12">
        <div class="tm-bg-black-transparent text-center tm-services-header tm-testimonials-header">
          <h2 class="text-uppercase tm-services-page-title mb-4">
            {{ t('videos.title') }}
          </h2>
          <h4 class="mb-4">
            {{ t('videos.subtitle') }}
          </h4>

          <div class="input-group">
            <input
              v-model="searchQuery"
              @input="currentPage = 1"
              type="text"
              class="form-control rounded-0 border-0 p-4"
              :placeholder="t('videos.search_placeholder')"
              style="font-size: 1.2rem;"
            >
          </div>
        </div>
      </div>
    </section>

    <!-- Video Grid -->
    <section class="row tm-contact-row">
      <div class="col-12">
        <div v-if="paginatedVideos.length === 0" class="tm-bg-black-transparent text-center text-white p-5">
          <i class="fas fa-video-slash fa-2x mb-3 tm-text-primary"></i>
          <p class="mb-0">{{ t('videos.no_results') }}</p>
        </div>

        <div v-else class="row">
          <div
            v-for="video in paginatedVideos"
            :key="video.id"
            class="col-lg-6 col-md-6 mb-5"
          >
            <div class="tm-bg-black-transparent h-100 p-4 d-flex flex-column video-card">
              <!-- 16:9 Video Player / Thumbnail -->
              <div class="video-player-wrapper mb-3">
                <iframe
                  v-if="activeVideoId === video.id"
                  :src="getYouTubeEmbedUrl(video.youtubeUrl)"
                  :title="getTitle(video)"
                  class="video-iframe"
                  frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowfullscreen
                ></iframe>

                <div
                  v-else
                  class="video-thumbnail-box"
                  role="button"
                  tabindex="0"
                  :aria-label="`${t('videos.play')}: ${getTitle(video)}`"
                  @click="playVideo(video.id)"
                  @keydown.enter.prevent="playVideo(video.id)"
                  @keydown.space.prevent="playVideo(video.id)"
                >
                  <img
                    :src="getYouTubeThumbnailUrl(video.youtubeUrl)"
                    :alt="getTitle(video)"
                    class="video-thumbnail-img"
                    loading="lazy"
                  >
                  <div class="video-play-overlay">
                    <span class="video-play-circle">
                      <i class="fas fa-play"></i>
                    </span>
                  </div>
                </div>
              </div>

              <!-- Video Title -->
              <h3 class="tm-text-primary mb-2">{{ getTitle(video) }}</h3>

              <!-- Tags -->
              <div v-if="video.tags && video.tags.length" class="mb-3">
                <span
                  v-for="tag in video.tags"
                  :key="tag"
                  class="badge badge-secondary mr-1 p-2"
                >
                  {{ tag }}
                </span>
              </div>

              <!-- Description -->
              <p class="text-white small flex-grow-1 mb-3">
                {{ getDescription(video) }}
              </p>

              <!-- Action Buttons -->
              <div class="mt-auto border-top pt-3 d-flex justify-content-between">
                <button
                  type="button"
                  class="btn btn-info btn-sm flex-fill mr-2 rounded-0"
                  :disabled="activeVideoId === video.id"
                  @click="playVideo(video.id)"
                >
                  <i class="fas fa-play mr-1"></i>
                  {{ activeVideoId === video.id ? t('videos.playing') : t('videos.play') }}
                </button>

                <a
                  :href="getYouTubeWatchUrl(video.youtubeUrl)"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-danger btn-sm flex-fill rounded-0"
                >
                  <i class="fab fa-youtube mr-1"></i>
                  {{ t('videos.watch_youtube') }}
                </a>
              </div>
            </div>
          </div>
        </div>

        <!-- Pagination -->
        <div v-if="totalPages > 1" class="row mt-4 mb-5">
          <div class="col-12 text-center">
            <button
              @click="prevPage"
              :disabled="currentPage === 1"
              class="btn btn-secondary rounded-0 mr-2"
            >
              &laquo; {{ t('videos.prev') }}
            </button>

            <span class="text-white mx-3 font-weight-bold">
              {{ locale === 'vi' ? `Trang ${currentPage} / ${totalPages}` : `Page ${currentPage} of ${totalPages}` }}
            </span>

            <button
              @click="nextPage"
              :disabled="currentPage === totalPages"
              class="btn btn-secondary rounded-0 ml-2"
            >
              {{ t('videos.next') }} &raquo;
            </button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.tm-services-header {
  position: relative;
  z-index: 102;
  width: 100%;
  padding: 85px 15px 37px 15px;
}

.tm-text-primary {
  color: #66CCFF;
}

.badge-secondary {
  background-color: rgba(255, 255, 255, 0.2);
  font-weight: normal;
}

.video-player-wrapper {
  position: relative;
  width: 100%;
  padding-top: 56.25%; /* 16:9 aspect ratio */
  background: #000;
  overflow: hidden;
}

.video-iframe,
.video-thumbnail-box {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.video-thumbnail-box {
  cursor: pointer;
}

.video-thumbnail-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease, filter 0.3s ease;
}

.video-thumbnail-box:hover .video-thumbnail-img {
  transform: scale(1.03);
  filter: brightness(0.8);
}

.video-play-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.25);
  transition: background 0.3s ease;
}

.video-thumbnail-box:hover .video-play-overlay {
  background: rgba(0, 0, 0, 0.45);
}

.video-play-circle {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: rgba(220, 53, 69, 0.92);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.4rem;
  padding-left: 4px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.5);
  transition: transform 0.2s ease, background 0.2s ease;
}

.video-thumbnail-box:hover .video-play-circle {
  transform: scale(1.1);
  background: #ff0000;
}
</style>
