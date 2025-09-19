import streamlit as st
from chatbot import LegalChatbot
import time

# Page config
st.set_page_config(
    page_title="Nepal Legal Assistant",
    page_icon="⚖️",
    layout="centered"
)

# Custom CSS
st.markdown("""
<style>
.main-header {
    text-align: center;
    color: #1f4e79;
    font-size: 2.5rem;
    margin-bottom: 1rem;
}
.chat-message {
    padding: 1rem;
    border-radius: 10px;
    margin: 1rem 0;
}
.user-message {
    background-color: #e3f2fd;
    border-left: 4px solid #2196f3;
}
.bot-message {
    background-color: #f3e5f5;
    border-left: 4px solid #9c27b0;
}
</style>
""", unsafe_allow_html=True)

# Initialize chatbot (cached, so it doesn't reload every input)
@st.cache_resource
def load_chatbot():
    return LegalChatbot()

# Main app
def main():
    st.markdown('<h1 class="main-header">🏛️ Nepal Legal Assistant</h1>', unsafe_allow_html=True)
    st.markdown("---")
    
    # Initialize session state
    if "messages" not in st.session_state:
        st.session_state.messages = [
            {
                "role": "assistant", 
                "content": "नमस्ते! 🙏 I am your Nepal Legal Assistant. I can help you with Nepalese laws, acts, and regulations. How can I assist you today?"
            }
        ]
    
    # Load chatbot
    try:
        chatbot = load_chatbot()
    except Exception as e:
        st.error(f"Error loading chatbot: {str(e)}")
        st.stop()
    
    # Display chat messages
    for message in st.session_state.messages:
        with st.chat_message(message["role"]):
            st.markdown(message["content"])
    
    # Chat input
    if prompt := st.chat_input("Type your question here..."):
        # Add user message
        st.session_state.messages.append({"role": "user", "content": prompt})
        with st.chat_message("user"):
            st.markdown(prompt)
        
        # Generate response
        with st.chat_message("assistant"):
            with st.spinner("Thinking..."):
                response = chatbot.generate_response(prompt)
                st.markdown(response)
        
        # Add assistant response
        st.session_state.messages.append({"role": "assistant", "content": response})
    
    # Sidebar with info
    with st.sidebar:
        st.header("📋 Information")
        st.info("""
        This chatbot can help with:

        ✅ Nepalese laws and acts
        ✅ Legal procedures
        ✅ Rules and regulations

        ❌ Technical support
        ❌ Unrelated topics
        """)
        
        if st.button("🗑️ Clear Chat"):
            st.session_state.messages = [
                {
                    "role": "assistant", 
                    "content": "नमस्ते! 🙏 I am your Nepal Legal Assistant. How can I assist you today?"
                }
            ]
            st.rerun()

if __name__ == "__main__":
    main()
