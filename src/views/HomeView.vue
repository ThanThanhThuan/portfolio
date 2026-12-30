<script setup>
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()
</script>

<template>
  <div>
    <section class="row" id="tmHome">
      <div class="col-12 tm-home-container">
        <div class="text-white tm-home-left">
          <!-- Dynamic Translation -->
          <p class="text-uppercase tm-slogan">{{ $t('home.slogan') }}</p>
          <hr class="tm-home-hr" />
          <h2 class="tm-home-title">{{ $t('home.title') }}</h2>
          <p class="tm-home-text">
            {{ $t('home.desc') }}
          </p>
          <p class="tm-home-highlights">
            {{ $t('home.highlights') }}
          </p>
                  <router-link class="btn btn-primary" to="/projects">{{ $t('home.btn') }}</router-link>
        </div>
        <div class="tm-home-right">
          <img src="/img/mobile-screen.png" alt="App on Mobile mockup" />
        </div>
      </div>
    </section>

    <!-- Features -->
    <div class="row" id="tmFeatures">
      <div class="col-lg-4">
        <div class="tm-bg-white-transparent tm-feature-box">
        <h3 class="tm-feature-name">{{ $t('home.feat_perf') }}</h3>
        <div class="tm-feature-icon-container">
            <i class="fas fa-3x fa-laptop-code"></i>
        </div>
        <p class="text-center">C#, SQL, JavaScript, TypeScript, Python 
<br /><strong>Frameworks & Libraries:</strong> .NET, Vue.js, React, Angular, Node.js, Flutter</p>
        </div>
      </div>

      <div class="col-lg-4">
        <div class="tm-bg-white-transparent tm-feature-box">
            <h3 class="tm-feature-name">{{ $t('home.feat_support') }}</h3>
            <div class="tm-feature-icon-container">
                <i class="fas fa-3x fa-database"></i>
            </div>
            <p class="text-center">MongoDB, PostgreSQL, MySQL, SQL Server etc
<br /><strong>DevOps & Tools:</strong> Docker, Kubernetes, GitHub Actions, Azure, AWS</p>
        </div>
      </div>

      <div class="col-lg-4">
        <div class="tm-bg-white-transparent tm-feature-box">
            <h3 class="tm-feature-name">{{ $t('home.feat_marketing') }}</h3>
            <div class="tm-feature-icon-container">
                <i class="fas fa-3x fa-layer-group"></i>
            </div>
            <p v-if="locale === 'en'" class="text-center">Responsive design, accessibility, cross-platform optimization</p>
            <p v-else class="text-center">Thiết kế đáp ứng, khả năng tiếp cận, tối ưu hóa đa nền tảng</p>
        </div>
      </div>
    </div>

    <!-- Call to Action -->
    <section class="row" id="tmCallToAction">
      <div class="col-12 tm-call-to-action-col">
        <img src="/img/call-to-action.jpg" alt="Image" class="img-fluid tm-call-to-action-image" />
        <div class="tm-bg-white tm-call-to-action-text">
          <h2 class="tm-call-to-action-title">{{ $t('home.introduction') }}</h2>
          <p v-if="locale === 'en'">I am a Senior Full-Stack Multi-Platform Developer specializing in production-grade backend systems, AI integration, and code verification across web, mobile, and desktop environments. With $80K+ in verified client delivery and a 100% job success rate, I help teams build scalable APIs, embed practical AI capabilities into their products, and audit, secure, and optimize AI-assisted codebases so they can scale and ship with confidence.</p>
          <p v-else>Tôi là Lập trình viên Full-Stack đa nền tảng cấp cao, chuyên về hệ thống backend chuẩn production, tích hợp AI và kiểm chứng mã nguồn trên các môi trường web, di động và máy tính để bàn. Với hơn $80K+ dự án khách hàng được xác thực và tỷ lệ thành công 100%, tôi giúp các đội ngũ xây dựng API có khả năng mở rộng, tích hợp các tính năng AI thực tiễn vào sản phẩm, đồng thời kiểm toán, bảo mật và tối ưu hóa mã nguồn do AI hỗ trợ để tự tin mở rộng và phát hành sản phẩm.</p>
              <div class="d-flex justify-content-between">
                              <a href="https://github.com/thanthanhthuan" target="_blank" class="btn btn-dark mt-3">
                                    <i class="fab fa-github mr-1"></i> Github
                                </a>
           <router-link class="btn btn-info mt-3" to="/contact">{{ $t('nav.contact_me') }}</router-link>
                             </div>
          
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.tm-home-highlights {
  font-size: 0.95rem;
  font-weight: 600;
  line-height: 1.6;
  color: #ffffff;
  background: rgba(0, 0, 0, 0.35);
  border-left: 3px solid #66ccff;
  padding: 10px 14px;
  margin-bottom: 24px;
}
</style>