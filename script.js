// JSON Data representing the project
const projectData = {
    _id: { $oid: "63b64dc9e3b230ebb60a495d" },
    // ... JSON content as provided earlier
    category: "Course",
    commitment: "4 hours",
    commitment_type: "custom",
    description:
        "<p>Have you ever thought, Pareto's Law can be applied to cooking? Your thinking starts when you start thinking beyond your thinking.</p><p>Let's prepare Sandwiches, we will use Pareto’s Law. That’s an 80-20 approach.<br>80% of the time in researching, and planning and 20% of the time in implementation.</p><p>So for preparing sandwiches, we need vegetables, bread, cheese, butter and much more. So initially we collect all the stuff and then chop the vegetables, grate the cheese, and make a mash of potato. So this all comes in 80% and then comes 20% where we will roast the bread, spread the sauce, place the mash put some cheese, and heat it for a while and our sandwich is ready.</p><p>Similarly while creating any functionality 80% of the time is spent on consequences that might appear, some parameters we have to take care of, the scope of the variable, and some dependent functions, and then 20% comes from implementation.</p><p>Let's start thinking together, and search for how you can get the essence of project management.</p>",
    short_description:
        "You can learn project management by applying the simple methods of project management. How you can apply project management in each and every step of your deliverables? Let's figure it out together",
    title: "Technical Project Management",
    tasks: [
        {
            task_id: 18882,
            task_title: "Explore the world of management",
            task_description:
                "As a project manager, you play an important role in leading a project through initiation, planning, execution, monitoring, controlling and completion. How? Do you want to manage each and every step of your life?",
            status: "notworkyet",
            assets: [
                {
                    asset_id: 18883,
                    asset_title: "Technical Project Management",
                    asset_description:
                        "Story of Alignment\r\nScope of Agility\r\nSpecific Accountable \r\nStaggering Approach\r\n\r\n",
                    asset_content: "https://www.youtube.com/embed/TiMRwri1xJ8",
                    asset_type: "display_asset",
                    asset_content_type: "video",
                },
                {
                    asset_id: 18884,
                    asset_title: "Threadbuild",
                    asset_description:
                        "Watch the video and thread build, and jot out key threads while watching that video.",
                    asset_content: " ",
                    asset_type: "input_asset",
                    asset_content_type: "threadbuilder",
                },
                {
                    asset_id: 18885,
                    asset_title: "Structure your pointers",
                    asset_description:
                        "Write a 400-500 word article, from your thread. Publish your understanding, and showcase your learning to the entire world.",
                    asset_content: " ",
                    asset_type: "input_asset",
                    asset_content_type: "article",
                },
                {
                    asset_id: 18886,
                    asset_title: "4SA Method",
                    asset_description: "To explore more read more",
                    asset_content:
                        "https://dtthon.deepthought.education/sharer?id=01aa3cff-db8e-8d9d-afc0-1671715937878",
                    asset_type: "display_asset",
                    asset_content_type: "article",
                },
            ],
        },
    ],
};

// Elements references
const container = document.getElementById("dynamic-assets-container");
const taskTitleElem = document.getElementById("task-title");
const taskDescElem = document.getElementById("task-desc");

// CARD HEADER (Reusable)
function createCardHeader(title) {
    const header = document.createElement("header");
    header.classList.add("card-header");
    header.textContent = title;

    const infoBtn = document.createElement("button");
    infoBtn.classList.add("info-btn");
    infoBtn.title = "Info";
    infoBtn.setAttribute("aria-label", `Info about ${title}`);
    infoBtn.textContent = "i";
    infoBtn.addEventListener("click", () => {
        alert(`More info about: ${title}`);
    });

    header.appendChild(infoBtn);
    return header;
}

// VIDEO CARD
function createVideoAsset(asset) {
    const card = document.createElement("article");
    card.classList.add("card");
    card.appendChild(createCardHeader(asset.asset_title));

    const contentSection = document.createElement("section");
    contentSection.classList.add("card-content");

    const desc = document.createElement("p");
    desc.innerHTML = `<strong>Description:</strong> ${asset.asset_description.replace(
        /\r\n/g,
        " "
    )}`;
    contentSection.appendChild(desc);

    const videoWrapper = document.createElement("div");
    videoWrapper.classList.add("video-wrapper");
    const iframe = document.createElement("iframe");
    iframe.src = asset.asset_content.trim();
    iframe.allowFullscreen = true;
    iframe.frameBorder = 0;
    iframe.title = asset.asset_title + " Video";
    iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    videoWrapper.appendChild(iframe);

    contentSection.appendChild(videoWrapper);
    card.appendChild(contentSection);

    return card;
}

// THREADBUILDER CARD
function createThreadbuildAsset(asset) {
    const card = document.createElement("article");
    card.classList.add("card");
    card.appendChild(createCardHeader(asset.asset_title));

    const contentSection = document.createElement("section");
    contentSection.classList.add("card-content");

    const desc = document.createElement("p");
    desc.innerHTML = `<strong>Description:</strong> ${asset.asset_description}`;
    contentSection.appendChild(desc);

    const details = document.createElement("details");
    details.open = true;

    const summary = document.createElement("summary");
    summary.textContent = "Thread A";
    details.appendChild(summary);

    const threadContainer = document.createElement("div");
    threadContainer.id = `sub-thread-container-${asset.asset_id}`;
    threadContainer.classList.add("sub-thread-container");

    addSubThreadFields(threadContainer, 1);
    details.appendChild(threadContainer);

    const controls = document.createElement("div");
    controls.style.marginTop = "12px";

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.textContent = "+ Sub-thread";
    addBtn.className = "add-subthread-btn";
    addBtn.addEventListener("click", () => {
        const count =
            threadContainer.querySelectorAll(".sub-thread-group").length + 1;
        addSubThreadFields(threadContainer, count);
    });
    controls.appendChild(addBtn);

    const summaryLabel = document.createElement("label");
    summaryLabel.className = "summary-label";
    summaryLabel.style.display = "block";
    summaryLabel.style.marginTop = "12px";
    summaryLabel.innerHTML = "Summary for Thread A<br/>";

    const summaryTextarea = document.createElement("textarea");
    summaryTextarea.placeholder = "Enter Text Here";
    summaryTextarea.style.width = "100%";
    summaryTextarea.style.minHeight = "60px";

    summaryLabel.appendChild(summaryTextarea);
    controls.appendChild(summaryLabel);

    details.appendChild(controls);

    contentSection.appendChild(details);
    card.appendChild(contentSection);

    return card;
}

// Adds sub-thread input group
function addSubThreadFields(container, index) {
    const group = document.createElement("div");
    group.classList.add("sub-thread-group");
    group.style.display = "flex";
    group.style.gap = "12px";
    group.style.marginTop = "8px";

    const subThreadInput = document.createElement("textarea");
    subThreadInput.placeholder = `Sub thread ${index}`;
    subThreadInput.style.flex = "1";
    subThreadInput.style.minHeight = "60px";

    const interpretationInput = document.createElement("textarea");
    interpretationInput.placeholder = `Sub Interpretation ${index}`;
    interpretationInput.style.flex = "1";
    interpretationInput.style.minHeight = "60px";

    group.appendChild(subThreadInput);
    group.appendChild(interpretationInput);

    container.appendChild(group);
}

// ARTICLE INPUT CARD ("Structure your pointers")
function createArticleInputAsset(asset) {
    const card = document.createElement("article");
    card.classList.add("card");
    card.appendChild(createCardHeader(asset.asset_title));

    const contentSection = document.createElement("section");
    contentSection.classList.add("card-content", "structure-pointers");

    const desc = document.createElement("p");
    desc.innerHTML = `<strong>Description :</strong> ${asset.asset_description}`;
    contentSection.appendChild(desc);

    const form = document.createElement("form");
    form.onsubmit = (e) => e.preventDefault();

    const titleLabel = document.createElement("label");
    titleLabel.textContent = "Title";
    titleLabel.htmlFor = `article-title-${asset.asset_id}`;
    titleLabel.style.marginTop = "12px";
    form.appendChild(titleLabel);

    const titleInput = document.createElement("input");
    titleInput.id = `article-title-${asset.asset_id}`;
    titleInput.type = "text";
    titleInput.placeholder = "Enter Title";
    titleInput.style.width = "100%";
    titleInput.style.padding = "8px";
    titleInput.style.marginTop = "4px";
    form.appendChild(titleInput);

    const contentLabel = document.createElement("label");
    contentLabel.textContent = "Content";
    contentLabel.htmlFor = `article-content-${asset.asset_id}`;
    contentLabel.style.marginTop = "12px";
    form.appendChild(contentLabel);

    const contentTextarea = document.createElement("textarea");
    contentTextarea.id = `article-content-${asset.asset_id}`;
    contentTextarea.placeholder = "Write your article here...";
    contentTextarea.style.width = "100%";
    contentTextarea.style.height = "150px";
    contentTextarea.style.marginTop = "4px";
    form.appendChild(contentTextarea);

    contentSection.appendChild(form);
    card.appendChild(contentSection);

    // Initialize TinyMCE on this textarea after appending to DOM
    setTimeout(() => {
        if (window.tinymce) {
            tinymce.init({
                selector: `#article-content-${asset.asset_id}`,
                height: 200,
                menubar: true,
                plugins: [
                    "advlist autolink lists link image charmap print preview anchor",
                    "searchreplace visualblocks code fullscreen",
                    "insertdatetime media table paste code help wordcount",
                ],
                toolbar:
                    "undo redo | formatselect | bold italic | " +
                    "alignleft aligncenter alignright alignjustify | " +
                    "bullist numlist outdent indent | removeformat | help",
            });
        }
    }, 0);

    return card;
}

// 4SA METHOD CARD (display style article)
function create4SAAsset(asset) {
    const card = document.createElement("article");
    card.classList.add("card");
    card.appendChild(createCardHeader(asset.asset_title));

    const contentSection = document.createElement("section");
    contentSection.classList.add("card-content");

    const desc = document.createElement("p");
    desc.innerHTML = `<strong>Description :</strong> ${asset.asset_description}`;
    contentSection.appendChild(desc);

    const introDetails = document.createElement("details");
    const introSummary = document.createElement("summary");
    introSummary.textContent = "Introduction";
    introDetails.appendChild(introSummary);

    const introP = document.createElement("p");
    introP.textContent = "The 4SA Method, How to bring an idea into progress?";
    introDetails.appendChild(introP);

    contentSection.appendChild(introDetails);

    const threadADetails = document.createElement("details");
    threadADetails.open = true;
    const threadASummary = document.createElement("summary");
    threadASummary.textContent = "Thread A";
    threadADetails.appendChild(threadASummary);

    const threadAContent = document.createElement("p");
    threadAContent.textContent =
        "How are you going to develop your strategy? Which method are you going to use to develop a strategy? What if the project is lengthy?";
    threadADetails.appendChild(threadAContent);

    const seeMoreBtn = document.createElement("button");
    seeMoreBtn.textContent = "See More";
    seeMoreBtn.className = "see-more-btn";
    seeMoreBtn.style.marginTop = "6px";
    seeMoreBtn.addEventListener("click", () =>
        alert("Expanded content here...")
    );
    threadADetails.appendChild(seeMoreBtn);

    contentSection.appendChild(threadADetails);

    const exampleBox = document.createElement("div");
    exampleBox.className = "example-box";
    exampleBox.style.marginTop = "12px";

    const exampleHeader = document.createElement("strong");
    exampleHeader.textContent = "Example 1";
    exampleBox.appendChild(exampleHeader);

    const exampleText = document.createElement("p");
    exampleText.textContent =
        "You have a concept, How will you put into progress?";
    exampleBox.appendChild(exampleText);

    contentSection.appendChild(exampleBox);

    card.appendChild(contentSection);
    return card;
}

// Factory function to create correct asset card type
function createAssetContainer(asset) {
    switch (asset.asset_content_type) {
        case "video":
            return createVideoAsset(asset);
        case "threadbuilder":
            return createThreadbuildAsset(asset);
        case "article":
            if (asset.asset_type === "input_asset") {
                return createArticleInputAsset(asset);
            } else {
                return create4SAAsset(asset);
            }
        default:
            const unsupportedDiv = document.createElement("div");
            unsupportedDiv.textContent = `Unsupported asset type: ${asset.asset_content_type}`;
            unsupportedDiv.classList.add("card");
            unsupportedDiv.style.padding = "20px";
            return unsupportedDiv;
    }
}

// Render function to populate all task assets dynamically
function renderProjectTasks(project) {
    if (!project.tasks || project.tasks.length === 0) return;

    const firstTask = project.tasks[0];
    taskTitleElem.textContent = firstTask.task_title;
    taskDescElem.textContent = firstTask.task_description;

    firstTask.assets.forEach((asset) => {
        const assetCard = createAssetContainer(asset);
        container.appendChild(assetCard);
    });
}

// Initialize rendering on DOM ready
document.addEventListener("DOMContentLoaded", () => {
    renderProjectTasks(projectData);
});

// Sidebar Toggle Functionality
document.addEventListener("DOMContentLoaded", () => {
    const toggleSidebarBtn = document.getElementById("toggleSidebarBtn");
    const sidebarLeft = document.getElementById("sidebar-left");
    const mainContent = document.querySelector(".main-content");

    const closeNoticeBoardBtn = document.getElementById("closeNoticeBoardBtn");
    const sidebarRight = document.getElementById("sidebar-right");

    // Toggle left sidebar expand/collapse
    toggleSidebarBtn.addEventListener("click", () => {
        sidebarLeft.classList.toggle("expanded");
        mainContent.classList.toggle("sidebar-expanded");

        // Toggle button arrow direction
        if (sidebarLeft.classList.contains("expanded")) {
            toggleSidebarBtn.innerHTML = "&#10005;"; // X symbol when expanded
            toggleSidebarBtn.setAttribute("aria-label", "Collapse Sidebar");
        } else {
            toggleSidebarBtn.innerHTML = "&#10148;"; // Right arrow when collapsed
            toggleSidebarBtn.setAttribute("aria-label", "Expand Sidebar");
        }
    });

    // Toggle right Notice Board collapse
    closeNoticeBoardBtn.addEventListener("click", () => {
        if (sidebarRight.classList.contains("collapsed")) {
            // Show
            sidebarRight.classList.remove("collapsed");
            mainContent.classList.remove("notice-collapsed");
            closeNoticeBoardBtn.style.display = "block";
        } else {
            // Hide
            sidebarRight.classList.add("collapsed");
            mainContent.classList.add("notice-collapsed");
            closeNoticeBoardBtn.style.display = "none";
        }
    });
});
