export default function FloatingHeartsBackground() {
    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-20">
            <div 
                className="absolute inset-0 bg-repeat opacity-30"
                style={{
                    backgroundImage: 'url(/assets/generated/hearts-bg.dim_1920x1080.png)',
                    backgroundSize: '600px 400px',
                }}
            />
            
            {/* Animated floating hearts */}
            <div className="absolute top-10 left-10 text-6xl animate-float">💕</div>
            <div className="absolute top-20 right-20 text-5xl animate-float-delayed">💖</div>
            <div className="absolute bottom-20 left-20 text-5xl animate-float">💗</div>
            <div className="absolute bottom-10 right-10 text-6xl animate-float-delayed">💝</div>
            <div className="absolute top-1/2 left-1/4 text-4xl animate-float-delayed">💓</div>
            <div className="absolute top-1/3 right-1/4 text-4xl animate-float">💞</div>
        </div>
    );
}
