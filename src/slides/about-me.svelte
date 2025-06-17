<script lang="ts">
  import speakerPhoto from "/emanuel-ferraz.jpg";
  import github from "/github.png";
  import linkedin from "/linkedin.png";
</script>

<section>
  <div class="p-8 flex flex-col justify-between items-start">
    <h1 class="text-5xl font-bold mb-16">About The Speaker</h1>

    <div class="flex flex-row justify-between min-w-full">
      <div class="flex flex-col justify-between">
        <ul class="space-y-2 self-start ml-0">
          <li class="text-xl font-normal">
            Backend Engineer @ Uphold est. 2022
          </li>
          <li class="text-xl font-normal">
            Previously a Full-Stack Developer @ Mosano
          </li>
          <li class="text-xl font-normal">
            Open-source contributor when time and energy allows
          </li>
          <li class="text-xl font-normal">
            Main hobby is trying out other hobbies
          </li>
        </ul>

        <div class="space-y-2">
          <span class="flex flex-row items-center justify-start self">
            <img src={linkedin} alt="linkedin png" class="h-8 w-8 mb-0 mt-0" />
            <a class="text-xl ml-2" href="https://linkedin.com/in/kamefrede/"
              >linkedin.com/in/kamefrede/</a
            >
          </span>

          <span class="flex flex-row items-center justify-start">
            <img src={github} alt="github png" class="h-8 w-8 mb-0 mt-0" />
            <a
              class="text-xl ml-2"
              href="https://github.com/kamefrede"
              target="_blank">github.com/kamefrede</a
            >
          </span>
        </div>
      </div>
      <img src={speakerPhoto} alt="game of life gif" class="h-96 w-96" />
    </div>
  </div>
</section>
